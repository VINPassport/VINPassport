# Build scope

What we are building, what we are building it with, and the order it happens in.

Structure follows [NIGHTPASS](https://github.com/ODATANO/NIGHTPASS), the reference consumer
application on NIGHTGATE, because matching a working pattern beats inventing one.

---

## Three product constraints

Everything below is downstream of these. They are settled; see
[DECISIONS.md](DECISIONS.md) D11 to D14.

1. **Simple enough for anyone.** No user of any kind ever sees a wallet, a key, or the word
   "blockchain" unless they go looking for it.
2. **Every transaction is paid for by the project**, through a NIGHTGATE sponsor under our grant or
   our own wallet ([D37](DECISIONS.md#settled)). Customers never hold DUST or NIGHT.
3. **Every payment is fiat.** One-off, subscription or annual. No crypto payment path exists.

---

## The flow that has to be effortless

A buyer standing in a forecourt with a phone:

**Scan a QR code → see a verdict.** No login, no app, no wallet, no explanation of zero-knowledge
proofs. A page that says *Never written off ✓ · No reported accidents ✓ · One keeper ✓*. And if
they tap, *how do you know that?*

Three rules follow, and they bind every consumer-facing surface:

- **Verdicts, not data.** Three or four plain-language ticks. Detail lives behind a tap.
- **Never say "zero-knowledge proof" on a consumer surface.** Say *"verified without revealing the
  reading."*
- **No account required to read.** Reading a passport is public. Writing one is not.

---

## Sponsoring model

> **Scope: this is the product design, not the build that runs today.** Today each call is signed
> in this process and its fee paid by a NIGHTGATE sponsor under our grant, with one project wallet
> as fallback ([D37](DECISIONS.md#settled), [D24](DECISIONS.md#settled)): no per-organisation
> sessions, no `sponsorSessionId`, no lease pool. Everything below describes where
> custody and sponsoring are going once organisations onboard; treat the present tense as intent.
> The distinction matters for attribution: today the record says VINPassport asserted the fact,
> which is exactly Model A, and Model A is rejected below. Reaching Model B is Phase 1 work.

Three custody models were considered. The distinction is not cosmetic: it decides who the record
says asserted a fact.

| | Who signs | Attribution lands on | Verdict |
|---|---|---|---|
| A | VINPassport | VINPassport | **Rejected** |
| B | VINPassport, per-org | The organisation | **Chosen** |
| C | The organisation, locally | The organisation | Supported later |

**Why A is rejected.** If VINPassport signs everything, VINPassport asserts everything. A dealer supplies
a false accident count and the record says *we* claimed it. That transfers liability for data we
cannot verify onto the party least able to verify it, and it destroys the traceability that Phases
0 and 1 exist to provide.

**Model B, as designed** (not yet built; see the scope note above). VINPassport custodies one wallet
session per organisation. A treasury **pool** pays every fee via NIGHTGATE's `sponsorSessionId`. The
dealer authenticates with an email and a password, and their name lands on the record.

### The treasury is a pool, not a wallet

Since NIGHTGATE 0.17.2, `NIGHTGATE_FEE_SPONSOR_SESSION` is a **lease pool** of sponsor sessions, and
the reason matters:

> A dust wallet carries ONE spend in flight (concurrent balances race its notes into `1010`
> rejects), so sponsoring throughput scales with the NUMBER of sponsor wallets.

Each sponsored job leases one wallet for its duration; callers queue on the pool
(`NIGHTGATE_SPONSOR_LEASE_WAIT_MS`, default 120s); a sponsor failing retryably is benched
(`NIGHTGATE_SPONSOR_COOLDOWN_MS`) while the job tries the next. Omitting `sponsorSessionId`, or
passing the reserved pool sentinel, uses the pool. Pinning an explicit session is a security
boundary and stays exact.

**Consequence for capacity planning:** peak concurrent anchoring is bounded by the number of sponsor
wallets, each needing its own registered NIGHT UTxO for dust generation. Treasury sizing is a count
of wallets, not a balance.

### Batching is a reliability lever, not a cost one

`@odatano/nightgate-tx` takes `buildSponsorable({ calls: [...] })`, carrying up to **8 circuit calls
in one transaction, one submission, one sponsoring**, with a pre-proving causality check so a
violating batch fails locally and spends nothing.

**This section used to claim batching was the primary unit-economics lever, and asked for that to
be measured in Phase 0. It was measured on 2026-10-14, and the claim was wrong.** A fee tracks the
work a transaction does, not the number of transactions it arrives in, so there is no "one fee"
saving to collect:

| Calls | Batched as one transaction | As separate transactions | Difference |
|---|---:|---:|---|
| `registerPassport` + `initialiseField` | 0.8102 | 0.8125 | saves 0.3% |
| two proof calls | 0.8563 | 0.7445 | **costs 15.0% more** |

Figures in DUST at the protocol reference price, built against the deployed contract with real
proofs and nothing submitted. A fee is cost multiplied by a price the ledger moves every block, and
since the price is a scalar these ratios hold whatever it is.

**Paid on ledger 9, measured 2026-11-08** on Preview, one call per transaction
([D27](DECISIONS.md#settled)), as the chain recorded each fee:

| Transaction | Paid, DUST |
|---|---:|
| Deploy (carries all ten verifier keys) | 13.630 |
| `registerPassport` | 0.590 |
| `initialiseField`, `authoriseWriter`, `grantDisclosure`, `recordField`, `withdrawWriter` and the four claims | 0.307 to 0.311 each, with one `initialiseField` at 0.083 |
| The whole 14-call guided run | 4.377 |
| Committee update inserting six verifier keys (11.8 KB of keys) | 5.486 |
| A call to a read circuit (`holdsAtMost`) | 0.286 |
| Deploying the listing demo (one circuit) | 1.625 |
| A cross-contract call: the listing's `list` and VINPassport's `holdsAtMost` in one transaction | 0.418 |

These are paid fees on a live chain, not estimates: Preview is a different network from preprod
at a different price, so they are not a like-for-like comparison with the table above. The wallet's
estimate before submitting runs above what is paid (0.733 estimated against 0.590 paid for
`registerPassport`), so it is safe to budget against.

**Batch anyway, for the reasons that survive.** One transaction means one submission to fail, one
confirmation to wait for, less block space, and no window in which half an anchor is on chain. For
a flow a customer watches, that matters more than a fraction of a DUST. What it does not do is pay
for itself, and nothing in pricing should assume it does.

**Built to accept Model C.** `srv/lib/sponsor.ts` puts the signing source behind an interface with
two implementations: custodial now, external signer later. The treasury pays either way. An
enterprise customer that wants self-custody uses
[`@odatano/nightgate-tx`](https://github.com/ODATANO/NIGHTGATE): they build, prove and sign locally
and hand us a fee-unpaid transaction; we never see a key or a witness.

### What custodial signing does and does not prove

Stated plainly, because overclaiming here would be dishonest:

> Custodial attestation is **tamper-evident and attributable**. It is **not non-repudiable**.

A custodial signature proves VINPassport's infrastructure produced the record on an organisation's
behalf. It does not cryptographically prove that organisation intended it. Every attestation is
therefore paired with an **authenticated intent record**: who authenticated, when, from where, and
what they submitted. That is ordinary business evidence, not cryptographic proof, and it is
sufficient for commerce but not for a contested legal claim. Model C closes the gap for customers
who need it.

### Security requirements this creates

The wallets hold no funds, only the authority to attest, plus fees we supply. So this is not
financial custody. The real exposure is that a compromised key store would let false attestations be
written under a real organisation's name. That is harm to *our customer* caused by *our* breach, and
it is engineered against directly:

- Encryption key in a managed KMS, never an environment variable
- Per-organisation rate limits: we pay for every transaction, so an unmetered API is a cash leak
  as well as an abuse vector
- Volume anomaly alerting per organisation
- Full audit trail of authenticated intent

---

## Billing model

**Deferred: no billing in Phase 0.** The entitlement layer is designed so a provider drops in
later; nothing is integrated until unit costs are known.

**The principle: billing gates the action, not the chain.** Entitlement is checked in `srv/` before
NIGHTGATE is called. The contract never learns that an invoice exists. A pricing change never touches
crypto code.

**The dependency that decides pricing.** Plans cannot be priced until DUST cost per anchor and per
proof is measured. If an anchor costs more than a transfer fee nets, the model inverts. **Measuring
this is a Phase 0 task**, not a later one.

**Provider choice is open** and turns on EU VAT rather than features: a merchant-of-record provider
assumes VAT registration and remittance across member states, while a direct processor leaves that
obligation with us. Decide when billing is actually built.

---

## Repository structure

> **Scope: this is the CAP-era target layout, not what the repository looks like.**
> [D20](DECISIONS.md#settled) dropped the CAP application and [D21](DECISIONS.md#settled) replaced
> the three `app/` surfaces with one dependency-free Node server, so none of the tree below exists
> on disk. What is actually there:
>
> ```
> contracts/vinpassport/     the Compact contract and its compiled artefacts
> scripts/                   app-server, runner9, preprod-plan, scenario, deploy, run, export
> site/                      index, regulation, verify, proofs, intake, demo, assets
> deck/                      the Wave 1 deck
> test/                      passport.test.mjs (vitest), app/ (node --test), sdk-assumptions.mjs
> deploy/preprod.json        the deployment record
> docs/                      this directory
> ```
>
> Nothing is written in TypeScript: the repository is plain `.mjs` throughout, per
> [D11](DECISIONS.md#settled) and D21. Keep the tree below as the shape to grow back into when the
> service layer arrives in Phase 1: the module names still describe real responsibilities, and
> `query-guard` in particular is a requirement, not a nicety.

```
db/
  vehicle-schema.cds          vehicles, anchors, grants, attributes
  demo-schema.cds             seeded demo vehicles

srv/
  passport-service.{cds,ts}   read side: tier redaction, query guard
  producer-service.{cds,ts}   write side: create, anchor, prove
  demo-service.{cds,ts}       scripted scenarios
  lib/
    fields.ts                 the 32-slot provable registry (26 used, 6 reserved)
    vehicle-payload.ts        canonicalisation
    vehicle-anchor.ts         Merkle tree + anchoring
    tier.ts                   redaction rules
    query-guard.ts            reject $filter/$orderby probes of hidden columns
    sponsor.ts                treasury + per-org wallets, signing behind an interface
    chain-verify.ts           crawler-free verification
    entitlement.ts            plan checks (no provider yet)
  auth.ts   http-security.ts   server.ts

app/
  scan/        public QR landing, mobile-first
  explorer/    public verification
  console/     operator console

docs/          this directory
scripts/       seed, measure-dust-cost, treasury-topup
deploy/        docker-compose, Caddyfile
test/          unit, integration, ui-smoke
```

`query-guard.ts` is not optional. Redaction has to be enforced inside the query rather than
applied to its results, because a filter is as much a read as a projection is. NIGHTPASS ships the
same module for the same reason.

## Stack

**What is actually installed and running**, verified against `package.json`, `node_modules` and the deploy records on 2026-11-27:

| Layer | Choice | Why |
|---|---|---|
| Runtime | Node ≥22, plain `.mjs` | No build step, per [D11](DECISIONS.md#settled) / [D21](DECISIONS.md#settled) |
| Framework | none | One dependency-free Node server (D21). No CAP, no database |
| Contract | `vinpassport`, our own Compact contract | [D16](DECISIONS.md#settled) / [D18](DECISIONS.md#settled); compiler 0.36.0, language 0.28.0, build `f4b451e98c848285`: 26 exported circuits, 20 provable, 6 pure helpers |
| Chain runtime | `@midnight-ntwrk/compact-runtime` **0.21.0**, `@midnightntwrk/ledger-v9` 1.0.2 | Must match what the contract was compiled against |
| DPP core | `@odatano/dpp-sdk` **0.2.0**, exact | Width-aware Merkle helpers |
| Tx building | `@odatano/nightgate-tx` **0.26.0** and Midnight.js **5.0.3**, exact | Each call built, proven and signed locally, one per transaction ([D27](DECISIONS.md#settled), [D37](DECISIONS.md#settled)) |
| Proving | in-process wasm, `@midnightntwrk/zkir-v3` 3.2.1 | No proof server, no Docker |
| Fees | a NIGHTGATE sponsor under our grant; our own wallet's DUST as fallback | [D37](DECISIONS.md#settled), [D24](DECISIONS.md#settled) |
| Submission | the NIGHTGATE server for a sponsored call; Wallet SDK facade 5.0.1 for a self-paid one | A self-paid call goes straight to the public node |
| Contract tests | **vitest**, 184 | Midnight's own convention; see D17 |
| App unit tests | `node --test`, 463 | Platform runner, no `tsx` needed without TypeScript |
| SDK guard | `node test/sdk-assumptions.mjs`, 24 | Pins our assumptions about `dpp-sdk` |
| All UI | Plain HTML / CSS / JS | See below |
| Network | Mainnet: our contract `4055bcab…`, the current build, deployed 29 Nov 2026 ([D31](DECISIONS.md#settled)). Preprod: `ae25d201…`, the same build, 27 Nov 2026. Preview: `22723f4a…`, the 9 November build | Demo vehicles only until counsel has advised on real VINs |

**Planned for Phase 1, not installed:** `@sap/cds` ^10 and the `@odatano/nightgate` CAP plugin
(0.32.0 pinned), a SQLite→Postgres database, Playwright for E2E, and the `attestation-vault-32`
vault. We deployed our own contract instead, so the vault is a NIGHTGATE facility we have not
taken up. This table previously listed all of these as the stack; they were the pre-D20 plan.

**On UI:** NIGHTPASS uses SAPUI5 for operator apps and plain HTML for public ones. We use plain HTML
throughout, including the console. The product constraint is that this be simple enough for anyone,
and a framework that reads as enterprise software works against that, including for the small
independent dealer, who since [R6](DECISIONS.md#reversed) is stage three of the go-to-market cascade
rather than the beachhead, and is still someone the console has to suit.

**On version pinning:** ODATANO uses caret ranges on their own packages. We pin exact. Different risk
position when you are not the author. `@midnight-ntwrk/compact-runtime` is pinned to **0.21.0**
because it has to equal the `runtime-version` the compiler stamps into the contract (compactc 0.36.0
stamps 0.21.0, [D27](DECISIONS.md#settled)), and a caret range would silently allow a mismatch.

> **Superseded 2026-11-08 by [D27](DECISIONS.md#settled).** Ledger 9 reached mainnet on
> 6 November 2026, the pin was reviewed as promised below, and the build moved to compactc 0.36.0,
> language 0.28.0, runtime 0.21.0. The 0.31.1 / 0.23.0 / 0.16.0 build is history at the git tag
> `ledger8-preprod`. The text below is the reasoning of 14 October, kept as written.

**On being deliberately behind.** Checked 14 Oct 2026: the current Compact toolchain is **0.35.0**
(language 0.27.0, released 29 Sep 2026) and the current `compact-runtime` is **0.20.0**. We build with
**0.31.1 / 0.23.0 / 0.16.0** and intend to keep doing so.

That is not drift. Both 0.34.0 and 0.35.0 **target ledger 9, which is not deployed on mainnet**, and
the 0.35.0 release notes say in as many words that mainnet users should stay on 0.31.x. The
[release notes](https://github.com/midnightntwrk/compact/releases) also list breaking changes across
that gap: `add` and `mul` removed, point and scalar types renamed, stricter runtime checks on opaque
types and curve points, stricter ledger encodings.

Meanwhile [ledger 8.1.2 is what Preview, Preprod and Mainnet all run](https://docs.midnight.network/relnotes/overview),
so the toolchain that produced the deployed contract is the toolchain mainnet wants. Upgrading the
compiler would mean recompiling against a ledger no public network accepts, and upgrading
`compact-runtime` alone would fail the `checkRuntimeVersion('0.16.0')` call the compiler stamped into
the build.

The pin is reviewed when ledger 9 reaches mainnet, and not before.

**On two test runners:** contract tests and application tests exercise different things and follow
different conventions. See [DECISIONS.md](DECISIONS.md) D17.

---

## Phase 0

Ordered by dependency.

1. **Verify the [FIELDS.md](FIELDS.md) checklist** against installed packages; gates everything else
2. Scaffold CAP + NIGHTGATE 0.32.0, config modelled on NIGHTPASS's `cds.requires` block, registering
   `attestation-vault-32`
3. `npx nightgate-fetch-keys attestation-vault-32`: 32-slot prover keys are not packed in npm and
   are part of the artifact generation digest
4. `vehicle-schema.cds` + the 32-slot registry
5. Canonicalisation → anchor, one vehicle, end to end on preprod
6. **Treasury pool and sponsor wiring**: at least two sponsor wallets, each with a registered NIGHT
   UTxO, to exercise the lease pool rather than a single-wallet happy path. Confirm attribution lands
   on the organisation, not on us
7. **Measure DUST cost** per anchor and per proof, **batched versus unbatched**, and at width 32
   versus 16; gates all pricing
8. Predicates end to end: write-off status and accident count first, then a monotonic field
9. The verification surface: QR to verdict, mobile, no login (built at `site/verify/`)
10. Seed data and a demo scenario

**Not in Phase 0:** billing, hardware, tiered disclosure UI, the console beyond a rough form.

Sponsoring and cost measurement come **before** any polished UI. If the unit economics do not work,
the UI is wasted effort, and that is better learned in week one than week six.
