# Demo mode: real preprod runs, for anyone

> **Ledger 8.** This page describes the ledger 8 engine, which packed calls into batches through
> `@odatano/nightgate-tx` against the preprod contract. It is kept, with its scripts, at the git tag
> `ledger8-preprod` ([D27](DECISIONS.md#settled)). On ledger 9 the engine is
> `scripts/lib/runner9.mjs`: one call per transaction, built, proven and signed in this process,
> then handed through `@odatano/nightgate-tx` to a NIGHTGATE sponsor that pays the fee, with our own
> wallet as fallback ([D37](DECISIONS.md#settled)). Start it with `npm run app:chain` or
> `node scripts/run.mjs --network preprod`. The current build is live on mainnet as our contract
> `4055bcab…` (`deploy/mainnet.json`, [D31](DECISIONS.md#settled)) and on preprod as `ae25d201…`
> (`deploy/preprod.json`); the app server's chain demo targets preprod. Our Preview contract runs the 9 November build, which this
> tree refuses; to drive it, check out the tag `preview-2026-11-09`.

Wave 1 status: **shipped, public and live.** Engine, API and the visitor-facing
UI all landed in Wave 1: anyone can start a real preprod run at
[passport.vin/demo/](https://passport.vin/demo/), capped per UTC day. Everything
below runs behind `VINPASSPORT_PREPROD=1`, which is on in production.

The site's intake console runs the real compiled circuits in-process, which
proves the contract logic but not the chain. Demo mode closes that gap: a
visitor triggers a run that registers a passport, records history, and proves
claims **on the deployed preprod contract** (`deploy/preprod.json`), pays real
dust fees from the project wallet, and walks away with two artifacts:

1. **On-chain evidence**: transaction hashes and block heights anyone can
   check against the public indexer, plus the exact `curl` to do it.
2. **A receipt file**: the *private half* of the passport: every value and
   salt, none of which ever touched the chain. The receipt is the ownership
   proof: whoever holds it can open the commitments; nobody else can.

## Two routes, one engine

The surfaces: **`/demo/`** runs the guided route and renders the stepper;
**`/intake/`** carries a *Submit to Midnight preprod* toggle that sends the
registrar's own intake down the same engine. Both share
`site/assets/preprod-run.mjs` (renamed `site/assets/chain-run.mjs` on the ledger 9 line, where it
takes the network from the server instead of assuming preprod), so neither can drift from the other.

| Route | Who drives | What happens |
|---|---|---|
| **Guided** (`POST /api/demo/run`) | The server | A plausible vehicle is generated (fresh random `VPD…` VIN), registered with four live fields and a panel of declarations, given one odometer update, then asked four questions, **one of which is designed to fail**: "one keeper" on a two-keeper car. The visitor watches the circuit refuse it, and the refusal appears in the report as a result, not an apology. |
| **Manual** (`POST /api/demo/intake`) | The visitor | The same intake shape the console uses (fields, panel declarations, up to two update rounds, requested claims), but executed on preprod. The VIN is **always server-generated** (`VPD` prefix): demos never squat a real VIN and never collide with each other. |

Both routes share one queue (runs never conflict), one engine, and one cap.

## The cap

**20 runs per UTC day, global, guided and manual counted together.** The
status endpoint shows used/remaining and the reset time, so the limit is
visible before anyone starts. A run counts when it starts, whether or not it
succeeds, so retry-spam cannot stretch the budget.

It was 5, on the assumption that dust was the scarce thing. Measured on 16
October: a deploy and two full guided runs, twenty transactions between them,
left the balance unchanged at 60 DUST, because preprod prices every unit at
1 SPECK. Dust is not the constraint here and the old number was protecting
nothing.

What remains finite is time. The funding wallet carries **one spend in
flight**, so runs serialise rather than overlap, and a run takes 12 to 20
minutes depending on whether the ledger accepts the setup batch. Twenty runs
is therefore most of a day's wall clock, and a visitor's real limit is the
queue ahead of them, not the counter. The cap stays finite anyway, because
every run writes permanent public state.

## Anatomy of a run

```
simulate      dry-run every step through the compiled circuits, locally.
              In-circuit refusals are caught HERE, reported, and never
              submitted: a failed proof writes nothing, so nothing is sent
              that would fail.
wallet        confirm the funding wallet is at the chain tip, and that the
              node answers at all, before anything is proven for it.
              Pinged up to 3 times: measured 2026-10-13, the same
              `system_chain` call timed out 3 of 5 tries on a node that
              was working, and a single ping gated a run whose slot was
              already counted.
then per stage (a stage = one transaction, up to 8 batched calls):
  build       prove the contract calls in-process (wasm), sign with our key
  fund        balance the fee in dust from our wallet, prove the dust spend
  submit      one-shot WebSocket JSON-RPC to the preprod node
  confirm     watch the public indexer until the call is in a block
receipt       assemble the downloadable report
```

Calls are packed into as few transactions as the ledger allows, in dependency
order. Two rules decide the packing, and both were learned from rejected
transactions rather than from any signature:

**A call that updates an already-populated cell must be last in its
transaction.** The ledger's sequencing check refuses such a call when a later
intent follows it, and the node reports only a bare `1010`.

> **Sub-code note, corrected 2026-08-31.** This originally read "sub-code 188". Code 188
> (`SequencingCheckFailure`) is **retired**: the current ledger never emits it and keeps the number
> reserved so it cannot be reused. Live sequencing refusals arrive as **219 to 224**
> (`CallSequencingViolation` through `CallHasEmptyTranscripts`; causality is **223**). Separately,
> **170 is `InvalidDustSpendProof`**, a refused *fee proof*, usually from proving against a dust
> root the node has moved past, and **not** an out-of-dust condition. Treating it as one cost us a
> run: the wallet held 1.06e19 SPECKs while the message said it was empty. Genuine
> out-of-dust is **138** (`BalanceCheckOverspend`, DUST side). Verified against
> `midnightntwrk/midnight-node`, `ledger/src/versions/common/types.rs`; the runner's table lives
> beside `isStaleDustProof` in `scripts/lib/preprod-runner.mjs`.
Reading our own circuits tells you which calls those are:

| Circuit | Writes | Populated cell? |
|---|---|---|
| `registerPassport` | fresh `vinHash` into `passports` + `registrar` | no |
| `initialiseField` | fresh slot, fresh rule, fresh writer | no |
| `recordField` | **overwrites** the slot and the writer | **yes** |
| `proveFieldAtMost` | fresh `claimKey` into `claims` | no |

Only `recordField` writes a cell that already holds something, so it is the
only circuit that closes a transaction. The vendor's "anchor first, then
proofs" shape is still the one that works, and a guided run is now **two**
transactions: `[register + every init + the update]`, `[all claims]`.

`initialiseField` used to close one too, and not because of the field write.
It also bumped a global `updateCount` `Counter`, which is a single cell and
always populated, so one line of bookkeeping made a vehicle carrying sixty
fields cost sixty transactions. The counter was removed: nothing read the
number except a display, and an indexer can count field writes from the
events. Registration, initialisation and the proof circuits all insert fresh
keys only, so they batch freely.

**Per-call private state must be armed explicitly.** nightgate-tx runs a
call's `before` hook only when the transaction carries a *batch*; a single
call is proven with the witnesses exactly as they stand. An unarmed holder
reads as value 0 with a zero salt, and since `initialiseField` asserts
nothing about prior state, that **proves and lands**, writing a commitment
nobody can ever open. The engine therefore arms the first call itself and the
witness holder refuses to be read until something has armed it, so a missed
arming is a loud build error instead of a quiet zero on the public chain.
`test/app/preprod-plan.test.mjs` pins both rules.

A guided run is nine calls and lands in 13 to 20 minutes, depending on whether
the ledger accepts the setup batch or makes each call its own transaction. An
intake may ask for up to `MAX_CALLS_PER_RUN` calls, currently 24, which in the
split case is about half an hour. That ceiling is ours and bounds the wait, not
the chain's and not the wallet's; the job
API exposes each step's live status so a UI can render the wait as the story
it actually is: *this is a zero-knowledge proof being made and a real chain
accepting it*.

## The API

| Endpoint | Returns |
|---|---|
| `GET /api/demo/status` | `enabled`, `ready`/`warming`, capacity/used/remaining, reset time, queue length, contract address |
| `POST /api/demo/run` | `202 {jobId}`, guided run queued |
| `POST /api/demo/intake` | `202 {jobId}`, manual run queued (body: `fields`, `panel?`, `updates?`, `prove?`, `registrar?`) |
| `GET /api/demo/job?id=` | Job status + per-step progress + receipt when done |
| `GET /api/demo/report?id=` | The receipt as a file download |
| exhausted cap | `429` with the reset time |
| refused/failed steps | In the report, with the in-circuit reason |

## The receipt is the passport

The receipt carries the VIN, every field's value+salt per write, the panel
declarations, the per-run salt seed and the derivation rule, the content root,
the claim outcomes (proven / refused), and the transaction list with the
indexer query to verify it. Two properties worth stating plainly:

- **Completeness**: the content root and every field commitment can be
  recomputed from this file alone. Holding it *is* owning the passport.
- **Privacy**: each run uses a fresh random salt seed, so no two demo
  receipts are linkable and no receipt reveals anything about another run.

## Trust and key model

- The server holds the **only** writer key (the deploy wallet). Visitors
  never hold keys, sign nothing, and cannot write anything except through
  the capped, validated demo endpoints.
- Secrets stay in two env-pointed files outside the repo: the seed file and
  the wallet snapshot directory. Nothing in `site/` or this repo can reach
  them.
- The public site (GitHub Pages) stays static; only the API host runs the
  engine. CORS on `/api/*` admits exactly the passport.vin origins.

## Enabling it

```
npm run app:preprod
```

That fills in the environment below from the local layout and starts the same
server. Anything already set in the environment wins, so it is a shortcut
rather than a second way of configuring things:

```
VINPASSPORT_PREPROD=1
VINPASSPORT_SEED_FILE=/path/to/seed.env        # VINPASSPORT_SEED_HEX=<128 hex>
VINPASSPORT_STATE_DIR=/path/to/wallet-state    # {shielded,unshielded,dust}.blob
VINPASSPORT_DEMO_CAP=20                        # optional
node scripts/app-server.mjs
```

Without `VINPASSPORT_PREPROD=1` the server is exactly what judges clone and
run: in-process circuits, in-memory ledger, no wallet, no chain, no secrets.

Three things a deployment needs that a clone does not:

1. **The prover keys.** `contracts/vinpassport/src/managed/vinpassport/keys/`
   is gitignored: 18 MB of build artifacts that `compact compile` regenerates,
   and that the simulator (which proves nothing) never touches. Real proving
   does need them, so they have to be copied to the host or recompiled there.
2. **A synced wallet.** Building the dust state from nothing replays the whole
   preprod event stream, so the snapshots are copied in rather than rebuilt.
3. **Sole ownership of that wallet.** Two processes on one seed spend the same
   dust twice and both get rejected, so exactly one host runs the engine.

### Warm the snapshot before a cold run, not during it

A run begins by restoring the wallet from the snapshot and catching it up to
the tip, and that catch-up is charged to the run. Measured on 16 October,
back to back on the same machine:

| Snapshot age at start | Time from enqueue to "wallet at tip" |
| --- | --- |
| 19 hours | **65 s** |
| minutes | **8 s** |

The engine saves a snapshot after every run, so consecutive runs already pay
the small number. The exposure is the first run after a quiet spell.

`npm run warm:dust` (with `VINPASSPORT_SEED_FILE` set) does the catch-up on
its own. Run it **ahead** of a planned demo, not immediately before one:
the work is the same either way, so moving it to the moment before a run
saves nothing. It only helps when it overlaps something else, which is why it
is a separate command rather than a step inside the runner.

Never run it while a demo run is in flight. Both write the same snapshot
directory, and the rule above about one process per seed is the same rule.

### Warming does not refresh the other two snapshots

`warm:dust` syncs the dust wallet **alone**, deliberately: the shielded
wallet's own stream is the same order of magnitude and nothing about it is
needed to know how much dust there is. So a long warm leaves
`shielded.blob` and `unshielded.blob` exactly as old as they were, and the
server judges staleness on all three together. Warming for an hour therefore
does not, by itself, get a two-day-old snapshot set past the replay limit.

Past the limit (48 h, `VINPASSPORT_MAX_SNAPSHOT_AGE_H`) there are two moves:

| | What it does | Cost |
|---|---|---|
| `VINPASSPORT_MAX_SNAPSHOT_AGE_H=<hours>` | replays forward from the snapshots anyway | one attempt, bounded by the warmup ceiling |
| `VINPASSPORT_DISCARD_STALE_SNAPSHOTS=1` | starts the shielded and unshielded wallets from their keys | about 1.6M zswap events, and one transport error restarts it |

Raising the limit is worth one attempt when the snapshots are only a little
over, because a run that reaches the tip writes a fresh snapshot and the
problem is gone. The dust snapshot is never discarded by either: `warm:dust`
maintains it separately and rebuilding it is the expensive half.

## How it is deployed

Two services, because restoring the wallet is heavy synchronous WASM work that
blocks the Node event loop outright on a small box, and a single process would
take the public API down for minutes on every restart:

| Service | Port | Holds the wallet | Job |
|---|---|---|---|
| `vinpassport-app` | 8790 | no | the public API, always answering |
| `vinpassport-demo` | 8791 | yes | the preprod engine, blocks while it warms |

Caddy routes `/api/demo/*` to the engine and everything else to the API, so a
warming engine never delays anything else. The client half knows this too: a
service that accepts the connection and says nothing is reported as *starting*
rather than absent, and the demo page rechecks until it is ready.
