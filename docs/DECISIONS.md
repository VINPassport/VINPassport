# Decisions

Settled choices and the reasoning behind them. If something here looks wrong, the reasoning is
written down precisely so it can be argued with, but bring an argument, not a preference.

Dates are when the decision was taken.

---

## Settled

### D1: Build on NIGHTGATE; do not fork it · 2026-08-21
VINPassport is a consumer application of `@odatano/nightgate`, in the same relation to it as NIGHTPASS.
General needs go upstream as requests or PRs; vehicle-specific work stays here.

**Why:** NIGHTGATE already solves anchoring, ZK predicates, disclosure grants and wallet
infrastructure, with ~89% test coverage and a real release cadence. Rebuilding it would cost months
and produce something worse. Apache-2.0 means forking stays available if the relationship changes.

### D2: Midnight, not Cardano · locked pre-2026-04, reaffirmed 2026-08-21
Privacy is the product, and Midnight's ZK model is the reason the disclosure tiers mean anything.

**Note:** ODATANO's centre of gravity is Cardano; NIGHTGATE is its Midnight arm. A DAYPASS-style
Cardano twin is a plausible *later* addition: the two share a frozen core so a dual-chain credential
is a known path, but it is not in scope and must not dilute Phase 0.

### D3: Framed as Regulation (EU) 2026/1738 compliance infrastructure · 2026-08-21
The Digital Circularity Vehicle Passport (Article 13 of
**[Regulation (EU) 2026/1738](https://eur-lex.europa.eu/eli/reg/2026/1738/oj)**) is mandatory from
1 Sep 2032; the regulation entered into force 13 Aug 2026 and applies from 1 Sep 2028. Full
citations and primary sources: [REGULATION.md](REGULATION.md).

**Why:** it converts VINPassport from a product nobody is obliged to buy into an implementation of an
obligation everyone in scope must meet. It also resolves a real structural problem in the earlier
positioning, where the paying customer (OEMs) was not the customer whose pain justified the product
(used-car buyers). Compliance collapses that gap.

**Do not overclaim.** [ESPR (Reg 2024/1781)](https://eur-lex.europa.eu/eli/reg/2024/1781/oj)
explicitly *excludes* vehicles at Article 1(2); the
[battery regulation](https://eur-lex.europa.eu/eli/reg/2023/1542/oj) reaches the battery, not the
vehicle. 2026/1738 is the correct and only citation for a vehicle-level passport obligation; see
[REGULATION.md](REGULATION.md).

### D4: No patent. Apache-2.0, fully open source · 2026-08-21
The patent track is dropped. No CIPC filing, no UK IPO filing.

**Why:** the novelty position became uncertain in absolute-novelty jurisdictions, and resolving that
uncertainty would have cost more than the protection was worth at this stage. Open-source also
matches the ODATANO stack and satisfies Catalyst's licensing requirement.

**Consequence:** the hardware attestation layer is defended by execution and partnership, not by IP.
The local patent drafts remain local, because dropping the track is not a reason to publish claim language.

### D5: Clients never need a crypto wallet; fees are fiat · locked 2026-04-02
No client of any kind is asked to hold NIGHT, DUST, or a wallet.

**Why:** blockchain complexity is an implementation detail, not something to push onto a dealer.
Previously a hand-wave; NIGHTGATE's **fee sponsoring** makes it a real mechanism: a caller with no
funds has their transaction paid for without the sponsor ever seeing a key, witness or preimage.

### D6: Chip-free; no hardware root of trust · 2026-08-21, amended 2026-09-09
Document anchoring only. No secure element, no sensor signature, no on-device proving.

> **Amended 2026-09-09 by [R5](#reversed): the "hardware is Phase 2" half no longer holds.** This
> decision originally read *"Chip-free through Phase 1; hardware is Phase 2"* and closed with
> *"the chips return in Phase 2 to close the trust gap."* They do not return on any schedule. What
> survives is the whole of the decision now rather than a phase of it: chip-free, full stop.

**Why:** it removes the OEM dependency that previously blocked everything, making the product
demonstrable now instead of after a manufacturer partnership.

**And the trust gap it left open closes elsewhere.** A proof inherits the trust of whoever wrote the
value, so the gap closes at the **writer**, an accountable source committing the value, not at a
sensor. That is the line in [ARCHITECTURE.md](ARCHITECTURE.md), and it is still the thing NIGHTGATE
documents and does not attempt to fill.

### D7: Independent dealers are the beachhead · 2026-06-04 · **REVERSED**, see [R6](#reversed)
Kept as a numbered stub so D7 is not reused. The decision, its reasoning and its reversal are
recorded in full at [R6](#reversed).

### D8: One repository · 2026-08-21
A single `vinpassport` repo, not the eight-repo split of the previous build.

**Why:** the seven-portal split was a significant part of why v1 stalled: cross-repo dependency
management consumed effort that should have gone into the product. Split later only when something
genuinely needs to ship on its own cadence.

### D9: Preprod is the deployment target · 2026-08-21 · **AMENDED** 2026-11-08 by [D27](#settled)
Not mainnet. NIGHTGATE hard-gates mainnet submission off pending an unresolved node issue.
Since ledger 9, Preview is the rehearsal network and the ledger 8 preprod build is kept at a tag ([D27](#settled)).

**Amended 2026-11-27:** NIGHTGATE now submits on mainnet only when its operator turns it on
([ARCHITECTURE.md](ARCHITECTURE.md), "Hard constraints"). Preprod moved to ledger 9 on
9 November ([D27](#settled)), and the current build is live there as our contract `ae25d201…`,
deployed on 27 November 2026 with our own keys ([`deploy/preprod.json`](../deploy/preprod.json)).

### D10: Pin exact `@odatano/*` versions · 2026-08-21
Never a `^` or `~` range on any ODATANO package.

**Why:** 0.x with roughly weekly breaking changes. A whole attestation lane was removed at 0.16.0;
leaf salting at the same version broke every older client. Also keep a vendored copy of the exact
version in use, because the org has a bus factor of one.

### D11: Plain HTML/CSS/JS for every UI surface, console included · 2026-08-22
No SAPUI5, no React, no build-step framework for application UI.

**Why:** the product constraint is that this be simple enough for anyone, including a used-car buyer with a
phone, a two-person independent dealer. NIGHTPASS uses SAPUI5 for operator apps and plain HTML for
public ones; we go plain throughout, because our operator *is* a small dealer rather than an SAP
shop. Also avoids a framework learning curve on a small team.

### D12: Custodial per-organisation wallets, built to accept external signers · 2026-08-22
VINPassport custodies one wallet session per organisation. `srv/lib/sponsor.ts` puts the signing source
behind an interface so self-custody drops in later without a rewrite.

**Why:** attribution is the entire value of Phases 0 and 1. If VINPassport signed everything, VINPassport
would be asserting facts it cannot verify, transferring liability in exactly the wrong direction.
Per-organisation wallets keep the dealer's name on the record while never showing them a key.

**Claim honestly:** custodial attestation is tamper-evident and attributable, **not** non-repudiable.
Pair every attestation with an authenticated intent record. See [BUILD-SCOPE.md](BUILD-SCOPE.md).

### D13: Every transaction sponsored from a VINPassport treasury pool · 2026-08-22, amended 2026-08-23
No customer ever holds DUST or NIGHT. A **pool** of treasury sponsor sessions pays all fees.

> **Amended 2026-08-31 by [D24](#settled) and 2026-11-24 by [D37](#settled):** a NIGHTGATE
> sponsor pays under our grant, with our own wallet as fallback. Still no customer holds DUST or
> NIGHT.

**Amendment (2026-08-23):** this originally said "a designated treasury session", singular. That was
wrong. Since NIGHTGATE 0.17.2 `NIGHTGATE_FEE_SPONSOR_SESSION` is a lease pool, because *"a dust
wallet carries ONE spend in flight, so sponsoring throughput scales with the NUMBER of sponsor
wallets."* Peak concurrent anchoring is bounded by wallet count, each needing its own registered
NIGHT UTxO. **Treasury sizing is a count of wallets, not a balance.**

**Consequence:** we pay per transaction, so per-organisation rate limiting is a cost control, not
just an abuse control. Treasury NIGHT is free on preprod and a real operating cost on mainnet.
Batching (up to 8 calls per transaction, one fee) is the primary lever on that cost.

### D15: Target `attestation-vault-32`, 32 slots, depth 5 · 2026-08-23
The vehicle document family uses the 32-slot vault lineage introduced in NIGHTGATE 0.19.0, with 26
fields in use and 6 reserved.

**Why:** cross-root proofs relate documents of the same width only, so *"a document family picks a
width and keeps it."* With nothing yet anchored the choice is free; after launch it is a migration
onto a different contract lineage. The previous 16-slot panel was full on day one with twelve
credible fields cut, several plausibly mandatory once 2026/1738 applies in 2028.

**Costs accepted:** the lineage is new (shipped 2026-08-22), prover keys scale linearly so proving is
heavier, and the keys need a separate `npx nightgate-fetch-keys attestation-vault-32` step because
they are not packed into npm. Width 32 versus 16 proving cost is measured in Phase 0.

**Ordering constraint:** reserved slots are typed by position: four numeric before the strings, two
string after, because numerics must precede all strings and reordering changes every root.

### D14: All payments fiat; billing gates the action, not the chain · 2026-08-22
One-off, subscription or annual, in fiat. No crypto payment path. Entitlement is checked in `srv/`
before NIGHTGATE is called; the contract never learns an invoice exists.

**Deferred:** no billing in Phase 0 and no provider chosen. Plans cannot be priced until DUST cost
per anchor and per proof is measured, which is why that measurement is a Phase 0 task.

### D16: VINPassport writes its own Compact contract; NIGHTGATE deploys and calls it · 2026-08-23
The vehicle passport logic lives in a VINPassport Compact contract with genuine private-state
management. NIGHTGATE registers it via `cds.requires.nightgate.contracts.<ref>` and supplies
deployment, invocation and fee sponsoring.

**Why:** the earlier plan leaned entirely on NIGHTGATE's precompiled `attestation-vault-32`, and
"no Compact toolchain required" was recorded as a benefit. That is the wrong shape for this project.
The passport's distinguishing logic, from readings held as witnesses, monotonicity proven in-circuit,
to values never disclosed, is ours, and it belongs in a contract we wrote and can reason about.

**Consequence:** Compact is now on the critical path. It has no native Windows binary, and on this
host `compact` resolves to the Windows NTFS utility, so **always compile in WSL2**. Toolchain verified
2026-08-23: CLI 0.5.2, compiler 0.31.1 (language 0.23, ledger 8), smoke compile passing.

**Attribution:** VINPassport is a consumer application built *on* NIGHTGATE, in the same relation
[NIGHTPASS](https://github.com/ODATANO/NIGHTPASS) is. That dependency is stated plainly in the
README rather than left to be discovered.

### D17: vitest for contract tests, `node --test` for the app layer · 2026-08-25
Two test runners in one repository, split by what they test. Contract tests run on **vitest**;
application unit tests, when they exist, run on **`node --test` + `tsx`**.

**Why:** D-era BUILD-SCOPE recorded `node --test` "deliberately not vitest", to match ODATANO. That
reasoning still holds for the CAP service layer, which is where we integrate most closely with their
tooling and where a contributor moving between the two codebases should find the same conventions.

It does not hold for contract tests. Those exercise compiled Compact circuits through
`@midnight-ntwrk/compact-runtime`, which is a Midnight concern rather than a CAP one, and Midnight's
own ecosystem tests contracts with vitest: `example-bboard` does, and the `midnight-cq` tooling
assumes it. A reviewer reading our contract tests is a Midnight reviewer, and they should find the
shape they expect.

**Cost, stated plainly:** two runners in one repo is worse than one, and `npm test` has to chain
them. That is accepted in exchange for each half matching the convention of the ecosystem it belongs
to.

**Also pinned here:** `@midnight-ntwrk/compact-runtime` at **exactly 0.16.0**, because it must equal
the `runtime-version` the compiler stamps into `contract-info.json`. A caret range would allow a
silent mismatch between the runtime the tests use and the one the contract was built for.

### D18: One field-generic contract; the integrity rule lives on the ledger · 2026-08-26
`vinpassport` no longer has odometer-specific circuits. It holds a commitment per
`(vehicle, field)` slot, and `initialiseField` fixes that field's **integrity rule** at creation:
`neverFalls` or `neverRises`.

**Why generic:** a passport is 32 fields. Four odometer circuits plus four near-identical write-off
circuits plus four for accidents is not a design, it is copy-paste, and it would have made the
contract the weakest thing in the repository rather than the strongest.

**Why the rule is stored rather than passed:** if the rule were a call argument, a caller would
simply pass the one that suits them. On the ledger and written once, it cannot be renegotiated, and
recreating a field to change it is refused.

**Why three rules:** a rule that could only ever point one way would not be a rule:
`initialiseField` would not need the argument, and nothing would be fixed at creation. The panel uses
two of the three. The lifecycle fields may never fall: mileage, accidents, keepers, services,
write-off category, and the inspection date. The regulatory declarations may never change at
all. Recycled content, the CO2 figure and the 3R percentages describe a design rather than a
sequence of events, and `neverFalls` would permit a recycled-content claim to drift upward, which is the
direction that flatters. Revising a declaration means re-anchoring the document, which moves every
slot with the content root. `neverRises` is carried so that a field which only declines can be added
as a data change rather than a contract change, and the tests prove that support is real rather
than aspirational.

**Consequence:** `proveFieldAtMost` with a bound of zero expresses "never written off" and "never
had a reported accident"; the odometer is simply field `odometerKm` under `neverFalls`, one field
among the panel rather than the subject of the contract. Every guard in the contract is
mutation-checked, 32 of 32: removing any one of them fails exactly the tests it exists for, and
`scripts/mutate-guards.mjs` is the standing check rather than a worked example.

**Scope note:** this is the VEHICLE's record. An EV's battery is a separate regime with its own
passport, and [NIGHTPASS](https://github.com/ODATANO/NIGHTPASS) covers that ground. The panel
carries a reference to a battery passport and does not restate its claims; see the open question on
slot 17 in [FIELDS.md](FIELDS.md). *Amended 2026-12-20 by [D39](#settled): VINPassport also issues
battery passports now; the vehicle's record still links to its battery's and never copies it.*

**Also fixed here:** `.gitignore` excluded prover keys with `managed/**/keys/`, which contains a
slash and so anchors to the repository root, so it never matched the real path under `contracts/`.
14 MB of keys were one `git add -A` away from being committed. Now `**/managed/**/keys/`.

---

### D19: A proven claim is recorded on the ledger; the value behind it is not · 2026-08-27

`proveFieldAtMost` and `proveFieldAtLeast` write a `Claim` to a `claims` ledger on success. The
claim carries the slot, the VIN hash, the field key, the bound, the direction, and the commitment
the proof opened. It never carries the value.

**Why:** as first written, both circuits only asserted and returned `[]`. The transaction's success
was the proof, but nothing on the ledger recorded it, so nothing indexed a proof by vehicle. A
scan-to-verdict page had no state to read and could only report that a passport exists. The
alternatives were verification by transaction hash (which needs the hashes handed to the verifier,
or a crawl of every transaction to the contract) and shipping only what the ledger already held
(which is not a verdict). Recording the claim makes the answer an O(1) read.

**Why the commitment is part of the claim:** a claim recorded permanently would otherwise become a
lie. Prove "at most 300 000 km", then record 310 000, and the old claim still sits on the ledger.
Binding the claim to the commitment it was proven against means a verifier comparing it with the
current `fieldCommitment` for the same slot sees a superseded claim for what it is, without being
told. The claim key includes the commitment too, so re-proving after an update writes a new claim
rather than overwriting the old one.

**What this discloses, deliberately:** the field key. Before this, only `slot = hash(domain, vinHash,
fieldKey)` was public, so an observer could not tell the odometer's slot from the write-off
category's. A claim names its field, because a verdict a verifier cannot read is not a verdict.
Fields nobody has claimed about stay unnamed. The VIN hash was already public: `passports` is
keyed by it. **The value remains private in every case**, and the test suite pins both halves: one
test asserts the field is published, the next asserts the reading is not.

**Why the claim carries `slot` and not just the hashes to derive it:** the scan page is plain
HTML/CSS/JS with no build step ([D11](#settled)), so it cannot run `persistentHash` to compute a
claim key or a slot. Everything it needs to render a verdict, and to check the claim is current,
has to be readable straight off the claim. That is a real constraint on the struct's shape, not
redundancy.

**Cost:** one map insert per proof. Enumerating `claims` to answer "what has this vehicle proven?"
is linear, which is fine at demo scale and is the thing to revisit when it is not, via an off-chain
index, or key derivation once the page can run `compact-runtime`.

**Mutation-checked.** Removing the claim write from `proveFieldAtMost` fails 9 tests and no others;
pointing `proveFieldAtLeast` at the `atMost` domain tag fails exactly the one test that separates a
ceiling from a floor.

### D20: `@odatano/nightgate-tx` with sponsored fees; no CAP for Wave 1 · 2026-08-27

> **Amended 2026-08-31 by [D24](#settled): the sponsored-fee half no longer holds.** We fund and
> submit our own transactions now. The library half, `nightgate-tx` for building, batching and
> proving, is unchanged and still on every run. Read the attribution paragraph below as history:
> it was accurate when written, and D24 carries the current wording.
>
> **Amended again 2026-11-24 by [D37](#settled):** sponsored fees are back with our own wallet as
> fallback, and `nightgate-tx` 0.26.0 is on the ledger 9 run path, one call per transaction.

VINPassport deploys and calls `vinpassport` through **`@odatano/nightgate-tx` 0.4.0**, with
ODATANO's hosted NIGHTGATE sponsoring the preprod fees. No SAP CAP application, no Postgres, no
proof server, and no wallet of our own to fund. [D16](#settled) is **deferred, not reversed**.

**Corrected 2026-08-27, same day.** This decision was first recorded on the premise that using
NIGHTGATE meant standing up SAP CAP, because `@odatano/nightgate` declares
`peerDependencies: { '@sap/cds': '>=10 <11' }`. That is the *CAP plugin*. There is a second package,
`@odatano/nightgate-tx`, described as *"drive a hosted NIGHTGATE and build transactions locally with
your own key"*: no CAP, no database, wasm proving in process. Our own `nightgate-demo` clone
already depended on it. The original plan (midnight-js plus a faucet-funded wallet) was more work
than this for a weaker result, and is kept only as the fallback below.

**Why:** Wave 1 was believed to close 2 September 2026 when this was written, and the Buildathon has
since moved it to **16 September 2026, 23:00**, so read the urgency here as historical.
This path needs no infrastructure, and sponsored
deploys shipped in NIGHTGATE 0.21.0 on 25 August, so the deploy is ours to run rather than something
we wait on ODATANO to do for us. Agent grants never used to include deploys; grant `shieldvin-w1`
carries `allowDeploy: true`, `maxDeploys: 2`, 200 sponsored jobs per UTC day.

**The privacy model is untouched, and this is the reason the dependency is acceptable.** Every
transaction is built, proven and **signed locally**; NIGHTGATE receives transaction bytes with the
fee unpaid, pays, and submits. It never holds a witness. Calls into our contract *cannot* run on
their server, because `recordField` and `proveField*` need witnesses the server has no material for.
[D13](#settled) holds: no end user touches a wallet, and deployment is a one-off admin act.

**Fallback, at the cost of one step:** because the transaction is signed before it leaves us, a
sponsor outage is survivable by submitting it ourselves from a funded wallet. That is a change to
the final step, not a rebuild, which is what makes the dependency on `api.nightgate.dev`
tolerable after the 503 incident on 25 August.

**Attribution consequence.** Wave 1 genuinely builds on ODATANO in three ways: the field panel's
derivation (`dpp-sdk`), local transaction building (`nightgate-tx`), and sponsored fees. The README
states all three, including that NIGHTGATE pays and submits but never sees a witness. Under-claiming
this would fail `w1-audit-fork`, which exists to state the relationship before a judge finds it.
What we must *not* claim is NIGHTGATE's CAP service, OData layer, `attestation-vault` contract, or
disclosure grants, none of which are in this submission.

**Watch:** `maxDeploys: 2` means one redeploy in reserve, and `registerPassport` is insert-once per
`vinHash`, so a redeploy starts from an empty ledger. Do not spend a deploy on a contract that is
not final.

### D21: A dependency-free app server makes the frontend functional · 2026-08-27

`npm run app` starts one Node server (no packages beyond Node itself) that serves the three
surfaces (verification, intake console, proof explorer) and runs the compiled circuits
in-process. Submitting the console form registers, records and proves for real; refusals are
returned and rendered, not hidden. Served statically (GitHub Pages), the same pages fall back to
the committed demo export, and the console produces an intake file instead, and each mode labels
itself.

**Why:** "fill in the fields and see the proofs" must actually work for anyone who clones the
repo, and the alternatives failed that test. Running `compact-runtime` in the browser needs a
bundler (against D11's no-build-step rule and unproven under deadline); a file-download-and-run-a-
script flow is not a frontend. One in-process server is the smallest thing that is honestly
functional, and it mirrors the real architecture, where an operator's backend runs proving and
buyers verify statically.

**The boundary that matters:** values submitted through the console exist only inside the server
process, exactly as they would inside a wallet. What `/api/ledger` exports is commitments and
claims, the same shape the chain would show, produced by the same export code as the committed
demo state (`scripts/lib/scenario.mjs`, shared so the two cannot drift).

### D22: The project is VINPassport; ShieldVIN is retired · 2026-08-27

The name ShieldVIN collided with an existing registered company, found before any
mainnet deploy and before the Wave 1 submission. The project, the GitHub organisation
(`VINPassport`), the repository (`VINPassport/VINPassport`), the npm scope
(`@vinpassport/passport`), and the contract (`contracts/vinpassport`) are all renamed.

Because nothing had been deployed to preprod, the rename reached the protocol layer at
zero cost: every domain-separation tag moved from `shieldvin:*` to `vinpassport:*`
(`vinpassport:field:v1`, `vinpassport:claim:atmost:v1`, `vinpassport:claim:atleast:v1`,
`vinpassport:leaf:v0`, `vinpassport:leafsalt:v0`), which changes the circuits and
therefore the eventual contract address. (The address itself is minted fresh with
each built deploy transaction; only the one that is submitted fixes it, and it is
recorded in `deploy/preprod.json` at that moment.) After a deploy this would have meant a second
grant slot and a migration; on 2026-08-27 it meant a recompile and a green test run.

One identifier deliberately keeps the old name: ODATANO's agent grant is `shieldvin-w1`.
That string is their record key, not our brand, and renaming it is not ours to do.

### D23: Wave 1 contract limits, stated rather than hidden · 2026-08-30

An adversarial security review of the deployed contract confirmed the commitment-opening pattern,
the ledger-pinned integrity rules and the domain separation are all correct. It also surfaced four
properties of the Wave 1 contract that we record here plainly, because a limitation a judge can
disprove costs more than one we name ourselves. The contract is deployed and immutable, so these are
disclosures for Wave 1 and fixes for Wave 2, not pre-submission patches.

1. **No access control on `registerPassport` or `initialiseField`.** Both are insert-once and
   neither checks the caller. Because `vinHash = blake2b(VIN)` is publicly derivable, any party can
   pre-register a VIN (fixing its `registrarId` and `contentRoot`) or seize a still-uninitialised
   field of a registered passport (fixing its value, salt and monotonicity rule), permanently, with
   no recovery circuit. This is a *liveness and integrity* gap, distinct from the already-documented
   *attribution* gap that the registrar string is unauthenticated. Wave 2 gates both circuits on a
   registrar identity derived in-circuit from a witness secret and compared to pinned ledger state
   (never `ownPublicKey()`).

2. **The VIN namespace is first-come and unrecoverable in Wave 1.** A corollary of (1): the first
   registration of a VIN is also the only one, forever. `BATCH-INTAKE.md` presents insert-once as a
   safety property, which it is, but the namespace has no allowlist yet, so first-come is also
   first-and-only. Wave 2: an allowlist of registrar identities pinned at deploy.

3. **Field commitments are not bound in-circuit to the anchored `contentRoot`.** No circuit reads
   the `contentRoot` value; proofs bind a value to its `fieldCommitment`, not to the anchored
   document. `ARCHITECTURE.md`'s trust-gap section now states this precisely. Wave 2 anchors field
   commitments as leaves of the same root, or proves inclusion.

4. **`vinHash` is public and its per-slot updates are an observable side channel.** `vinHash` is a
   cleartext key on the ledger and `slotOf(vinHash, fieldKey)` is reproducible off-chain from
   published constants, so an observer holding a VIN can enumerate its slots and see *which* field
   changed on each `recordField`, an event disclosure without a value disclosure. Since a same-value
   rewrite is permitted, scheduled cover-traffic rewrites decorrelate a write from an event; this is
   noted for Wave 2, not implemented in Wave 1. This corrects the earlier assumption (old D19 phrasing
   and a test comment) that an observer does not know the VIN, whereas the interested party always does.

The demo-data generator's salts are a separate, off-contract item tracked in the open-issues list.

### D24: We pay our own fees; the sponsor path is retired · 2026-08-31 · **AMENDED** 2026-11-24 by [D37](#settled)

The live demo funds its own transactions. Fees are balanced from DUST held in a VINPassport wallet
and submitted straight to the public preprod node with `author_submitExtrinsic`. ODATANO's hosted
NIGHTGATE is no longer in the runtime path at all: no token, no sponsor session, no
`api.nightgate.dev` call. [D20](#settled) is **amended, not reversed**: its library half stands.

**Why:** two reasons. The 503 on 25 August showed that a demo a judge runs on their own time cannot
have a hosted single point of failure in its critical path. And DUST turns out to be self-renewing:
it regenerates from NIGHT that is *registered for dust generation*, so a funded wallet refills
itself between runs rather than needing a faucet or a sponsor. Nine registered UTxOs currently
carry enough DUST for roughly two thousand runs against a self-imposed cap of five per day.

**This is the fallback D20 wrote down in advance**, not an improvisation: *"because the transaction
is signed before it leaves us, a sponsor outage is survivable by submitting it ourselves from a
funded wallet. That is a change to the final step, not a rebuild."* It cost one function.

**What still comes from ODATANO, and must keep being said:** the field panel's derivation
(`@odatano/dpp-sdk`), and local transaction building plus batch segment ordering
(`@odatano/nightgate-tx`), both on every single run. The **contract deployment on 28 August was
genuinely sponsored** under grant `shieldvin-w1`, and that stays in the attribution permanently.
What we must no longer claim is ongoing fee sponsoring: [D20](#settled)'s attribution paragraph was
written when that was true and is now an *over*-claim of a partner's involvement, which is worse
than an under-claim. README, org profile and ARCHITECTURE.md corrected the same day.

**Unchanged:** the privacy boundary. Every transaction was already built, proven and signed locally;
NIGHTGATE never saw a witness when it paid, and there is no witness to see now. [D13](#settled)
holds too: no end user touches a wallet; this is our treasury paying, which is exactly the model.

**Where NIGHTGATE returns:** disclosure grants in Phase 1. Self-funding fees was a resilience
decision for one demo, not a direction of travel.

**Amended 2026-11-08 by [D27](#settled):** on ledger 9, transactions are built with Midnight.js 5,
because `@odatano/nightgate-tx` targets ledger 8. The attribution above holds for the ledger 8
preprod build at the tag `ledger8-preprod`; on ledger 9 the ODATANO package on every run is
`@odatano/dpp-sdk`.

### D25: A vehicle's registrar admits other writers, per vehicle · 2026-10-14 · **AMENDED** 2026-11-24 by [D38](#settled)

Until today one identity could write a passport for its whole life: the registrar that registered
it. `allowedRegistrars` is fixed in the constructor with no circuit that adds to it, and
`initialiseField` and `recordField` refused anyone but the identity in `registrar[vinHash]`.

That is correct for the thing that binds first and wrong for a car. Euro 7's EVP is issued and
maintained by the manufacturer ([REGULATION.md](REGULATION.md), Annex V 3.1.1 and 3.2.1), so a
single writer is exactly right there. But a vehicle reaches a dealership, changes keeper, and is
serviced for fifteen years by people the manufacturer never names at the factory. A contract that
cannot express that is a contract where the rest of the history lives somewhere else, which is the
problem we exist to solve.

**The decision.** Two circuits, `authoriseWriter` and `withdrawWriter`, callable only by the
registrar of that one vehicle. Membership is a flat set keyed on
`writerKeyOf(vinHash, writerId)`, so one `writers` set holds every pair and no key can collide
with a slot, a claim or a registrar identity. Each field now also carries `fieldWriter[slot]`, the
identity that last wrote it.

**Three links of accountability, all public:** the registrars fixed at deployment, the one that
registered this vehicle, and the writers it admitted. **A writer cannot admit another writer.**
The chain stops at two levels on purpose: a registrar answers for who it let in, and that
statement stays true no matter how long the vehicle lives.

**What did NOT change, and was the whole question.** The integrity rules apply to an authorised
writer exactly as they apply to the registrar. A dealership with permission and with the current
opening still cannot write a lower odometer: the circuit refuses it. If delegation had quietly
traded that away it would have been the wrong feature at any price, so it is asserted directly
(`test/passport.test.mjs`, "THE RULE SURVIVES DELEGATION").

**What this costs in privacy, stated rather than discovered.** `fieldWriter` is public, and it is
new information. Before, every field was written by the registrar already named on the ledger, so
there was nothing to learn. Now a reader can see that the odometer was last written by a garage
and the keeper count by a dealership. That is the point, it is what makes a service record worth
more than a claim about one, and a registrar that does not want it can simply not admit anyone.
The values themselves stay hidden exactly as before.

**Authorising is not the whole handover.** Updating a field also needs the current value and its
salt, which are private state the registrar holds. An authorised writer that has not been handed
the opening can create fields that do not exist yet and cannot update one that does. Handing over
an opening is a deliberate disclosure, made per field, outside the contract. The contract cannot
do that part and does not pretend to; `scripts/disclose.mjs` is where that half lives.

**Not transfer.** The registrar role itself does not move. Transferring it can orphan a vehicle if
the receiving identity is wrong or its secret is lost, and nothing is recoverable afterwards. A
per-vehicle writer list gets the life cycle without that risk, and `allowedRegistrars` remains
fixed at deployment as [D23](#settled) describes.

**Status: deployed 14 October 2026, redeployed 16 October with the two-field circuit, and
redeployed 1 November with the disclosure grants ([D26](#settled))**, at
`c9a4733e3d9187e4487014e038a99af16cad0c29fb9fc9fcaa6b0f5350ad10ac`, block 3228852, fee paid from
our own dust. The addresses before it, the seven-export build of 13 October, the ten-export build
of 14 October and the eleven-export build of 16 October, are archived at
`deploy/preprod-superseded-*.json`.

Deploying meant a new address, a new guided run and re-measuring, which is why it was taken as its
own decision rather than folded in. It also created a hazard worth naming: a circuit's verifier
key is fixed at deployment, so a working tree ahead of the chain builds calls the node refuses
with nothing useful to say. `deploy/preprod.json` therefore carries a `buildId` over the compiled
artefacts, and anything about to submit compares before it spends a fee
(`scripts/lib/build-id.mjs`).

The demonstration ledger now shows the life cycle rather than describing it: the authority
registers vehicle A, a service garage records two services, and the selling dealership records the
reading at handover. `/verify/` names the party that last wrote the field behind each claim, and
the mileage claim on that vehicle resolves to the dealership rather than the manufacturer.

**On chain, 15 October 2026.** The guided run now authorises a writer and lets it write, in one
transaction: `a2550dd87a9ff5ddee9b82d02aafd0e49dbb081ec073c9ab2d6c491d2d4c1210`, block 2984363,
carrying `authoriseWriter` followed by a `recordField` proved under the dealership's own secret.
The dealership is registrar C, a listed authority that is **not** the registrar of that vehicle,
so the only thing permitting the write is the per-vehicle entry registrar A inserted for it. That
distinction is the point: it demonstrates delegation rather than registrar-ness.

Two consequences inside the runner. A run used to act as one identity throughout, so the witness
served one registrar secret for its whole life; the secret is now armed per call alongside the
value pair. And the intake console can ask for it: it sends the NAME of a party, never a secret,
and the server resolves that against identities it holds. A console that accepted a writer's
secret over HTTP would hand every viewer the ability to write as that party, which is the
opposite of what a per-vehicle writer list is for.

### D26: A disclosure tier is a bundle the holder hands over, checked by the reader · 2026-10-31

The plan inherited from NIGHTPASS ([ARCHITECTURE.md](ARCHITECTURE.md), "Disclosure tiers") put
tiers in a service: `passport-service.ts` would hold each vehicle's record, shape every answer to
the caller's tier, and refuse queries that probe columns the caller may not see. ROADMAP Phase 1
listed both. **That design is reversed ([R7](#reversed)) before any of it was built.** Three
reasons:

1. **The service would see everything.** To redact a value it must hold the value, for every
   vehicle, in the clear. That is the trust this project exists to remove, and it contradicts the
   site's own account of a claim: "No server decided that; the arithmetic did."
2. **There is nothing to run it on.** The site is static. A tier server would be a second
   component the live site cannot host, and tiers that only exist on a laptop demonstrate nothing.
3. **The primitive already exists.** `scripts/lib/disclosure.mjs` hands a reader one field's
   opening, which anyone can check against `fieldCommitment` on the public ledger with no key, no
   account and no proof server.

**The decision.** A tier is a bundle. The holder builds it; the reader checks it.

| Tier | Audience | The bundle carries | The reader learns |
|---|---|---|---|
| `public` | Buyer | Openings for the fields tagged `public` only: the vehicle as built and as declared | Those declared values. **No value and no salt for any field above `public`** |
| `trade` | Dealer, recycler, insurer, lender | Openings for the fields tagged `public` or `trade` | Those exact values, each checked against its commitment |
| `authority` | Registry, police, notified body | Openings for every field, and the VIN | The whole panel, checked field by field |

Any bundle may also cite claims already proven on the ledger, which reveal a bound and never a
value: a `public` bundle can show "never written off" without the write-off field appearing in it.

*Corrected the same day, before any code shipped.* The first version of this table gave the
`public` bundle no openings at all. That contradicted the policy it cites: the ARCHITECTURE table
has the buyer seeing make, model, year and the environmental declarations, which are public by
nature, and EVP data may not be gated beyond the VIN (Annex V 4.2.3). Because each field's salt
stands alone, opening a public field reveals nothing about any other.

The field-to-tier assignment is the table in [ARCHITECTURE.md](ARCHITECTURE.md), carried into the
field registry. The tool that builds a bundle **refuses** a field above the bundle's tier. The
code that checks one reports exactly which fields it opens and **flags** any above its declared
tier: such a bundle still verifies, because a holder may choose to give more, but the reader is
told.

**Why a bundle is provably bounded, not merely trimmed.** Each field's salt is derived on its own
from a seed the holder never hands over, so an opening for one field carries no material for any
other. A reader can confirm from the bundle alone which fields it opens and that it can open no
others.

**The on-chain half.** `grantDisclosure(vinHash, granteeId, tier)` and `revokeDisclosure`,
callable only by the vehicle's registrar and keyed like `writerKeyOf` on a domain tag of their
own. A grant records who was entitled to which tier, when, and on whose authority, which is the
same chain of accountability as [D25](#settled). **It cannot recall data already handed over.**
Disclosure is a one-way door; the grant makes the door auditable, not lockable.

**AMENDED 2026-11-24 by [D38](#settled):** `revokeDisclosure` is also callable by any current
registrar once the vehicle's registrar was removed (`stewardFor`). Granting stays with the
vehicle's registrar.

*Built 31 Oct.* The `Tier` type has only `trade` and `authority`: the public view needs no grant,
and Annex V 4.2.3 rules one out. Granting again replaces the tier; revoking a grant that does not
exist is refused; a grant never confers write access, because `writerFor` never reads `grants`.
A bundle may name its audience (`audienceId`), and the reader then reports whether the ledger
shows that identity holding a grant that covers the bundle's tier. A missing grant is reported,
not failed, for the reason over-disclosure is: the values still open their commitments. *On
preprod 1 Nov*: the guided run granted the dealership the trade view in block 3229987, and the
chain readback found that grant at `trade` after the dealership's write access was withdrawn.

**Who grants: the registrar, for now.** The keeper is arguably the party whose consent matters,
but the contract has no keeper identity and adding one is a larger change. Keeper consent is a
stated gap, not a solved problem.

**The provisions this answers to.**

- Reg (EU) 2026/1738 **Art. 13(6)(d)**: the conditions for access to the passport, including the
  right of access, are left to an implementing act due by 14 August 2030 and **not yet adopted**.
  Until it is, which audience sees which field is our design, and it must be revisited when the
  act lands. The same paragraph asks for "a high level of security and privacy", which a design
  that keeps values off any server meets more simply than one that centralises them.
- Reg (EU) 2025/1707 **Annex V 4.2.3**: EVP data needs nothing beyond the VIN to read. **EVP
  content is therefore always `public` tier**, never behind a bundle or a grant.
- Where vehicle data is personal data, which is an open question (EDPB Guidelines 01/2020 on
  connected vehicles, not yet read), GDPR **Art. 5(1)(c)** (data minimisation) and **Art. 25**
  (data protection by design and by default) point the same way as the bundle: hand over what the
  purpose needs.

**Where a reader sees it.** [passport.vin/disclose](https://passport.vin/disclose/) checks three
bundles for one demo vehicle in the browser, with the same `verifyBundle` the CLI and the tests
call, reached through the intake engine because that already carries the runtime's commitment
primitives. The bundles are written by `scripts/export-demo-state.mjs` in the same run as the demo
ledger, because the salts that open those commitments exist in that process and nowhere else, and
they say `local-simulator` so they cannot be read as preprod evidence. Bundles from a preprod run
follow the redeploy.

**What this costs, stated rather than discovered.** There is no query interface: a reader learns
what a bundle answers and cannot ask a new question of it. And a bundle can be forwarded. A tier
bounds what the holder hands over, not what a recipient does with it afterwards.

### D27: Ledger 9 is the main line; the ledger 8 preprod build is kept at a tag · 2026-11-08 · **AMENDED** 2026-11-24 by [D37](#settled)

Midnight mainnet has run ledger 9 since 6 November 2026 and Preview since its relaunch on
7 November; preprod is still on ledger 8
([Ledger 9 release notes](https://docs.midnight.network/relnotes/ledger-9.md)). The repository moves
to ledger 9 whole: Compact compiler 0.36.0 (language 0.28.0, runtime 0.21.0), Midnight.js 5.0.0 and
Wallet SDK 2. The ledger 8 build deployed on preprod, and every script that drives it, stays at the
git tag `ledger8-preprod`. **Amends [D9](#settled):** Preview is the rehearsal network, preprod is
read from the tag, and mainnet follows when its gates are met.

**Why a tag and not a legacy folder.** The first plan was a `legacy/ledger8/` folder with its own
install beside the new one. Calling a ledger 8 contract needs compact-runtime 0.16 next to 0.21, and
two copies of a WASM runtime in one install reject each other's objects; the [Midnight.js 5 migration
guide](https://github.com/midnightntwrk/midnight-js/blob/main/docs/releases/v5.0.0/migration-guide.md) says of running both that there is "no official recipe for this yet". A tag keeps the deployed
build reproducible exactly as it was, with none of that.

**The contract did not change.** compactc 0.36.0 compiles `vinpassport.compact` unchanged, and the
new build reproduces every hash, commitment and ledger state of the 0.31.1 build
([`test/app/golden-vectors.test.mjs`](../test/app/golden-vectors.test.mjs), 13 of 13). Registrar
identities, receipts, bundles and the browser verifier carry over. Verifier keys do change (ZKIR v3),
which is why ledger 9 has its own deploy.

**What changed around it.**
- **One call per transaction.** Batching saved 0.3% at best ([BUILD-SCOPE](BUILD-SCOPE.md)), and a
  single call is what Midnight.js 5 submits natively.
- **Proving stays in this process.** `@midnightntwrk/zkir-v3` proves ZKIR v3 circuits in wasm; no
  proof server and no Docker.
- **`@odatano/nightgate-tx` is not in the ledger 9 path.** Its current release (0.20.2, checked
  8 November 2026) targets ledger 8, so ledger 9 transactions are built with Midnight.js 5 directly.
  **This amends [D24](#settled)'s attribution:** on ledger 9, what comes from ODATANO on every run is
  `@odatano/dpp-sdk`; `@odatano/nightgate-tx` remains the ledger 8 path at the tag.
- **Exact pins ([D10](#settled)) now cover the Midnight packages.** `@midnightntwrk/ledger-v9` is
  pinned to the version Midnight.js 5 itself pins (1.0.0), and a test fails if any WASM package, or
  `effect`, is installed twice.
- **Fees are paid with at least two DUST spends** whenever the wallet holds two DUST coins. The
  ledger 9 release notes list a contract call paid with exactly one DUST spend as one the node can
  reject (ledger issue #838). The selection lives in one module so it can be removed when the ledger
  changes.

**Rehearsed in full on Preview, 8 November 2026.** Deploy at block 17102
([`deploy/preview.json`](../deploy/preview.json)); a guided run of 14 transactions in blocks 17890 to
18038; the readback checked 9 of 9 against the run's receipt; and the maintenance authority handed to
the committee of [D28](#settled).

**Amended 2026-11-10: preprod is on ledger 9 too.** It moved at block 3348434, 9 November 2026,
12:04:12 UTC, where the preprod node's runtime specVersion goes from 1000300 to 2001100, the version
Preview runs (both read from the nodes on 10 November). `scripts/lib/eras.mjs` now lets this build
deploy there. The 1 November contract stays a ledger 8 contract: the indexer still serves its state
(last action in block 3230032, read 10 November), this build refuses to read it or to treat its
record as callable (`requireRecordLedger`), and its tooling stays at the tag `ledger8-preprod`. Whether it still
accepts calls under ledger 9 has not been tried.

### D28: The maintenance authority is a 2-of-3 committee, never a single key · 2026-11-08

A Midnight contract's maintenance authority decides who may insert or replace its verifier keys,
and that is the only way a deployed contract takes a new proving system's keys in place. Without
it, a toolchain change means a redeploy, and a redeploy starts an empty ledger: every passport stays
readable at the old address and can never be written again.

**The decision.** Deploy with a custody key, because Midnight.js registers one key at threshold 1,
then hand the authority straight to a committee of three keys with a threshold of two, through a
`ReplaceAuthority` maintenance update signed by the custody key
([`scripts/maintenance.mjs`](../scripts/maintenance.mjs)). The new authority's counter is the old one
plus one, so the update cannot be replayed. Each member creates their own key and publishes only the
verifying key ([`scripts/make-committee-key.mjs`](../scripts/make-committee-key.mjs),
`deploy/committee.<network>.json`). A member may hold a Schnorr or an ECDSA (secp256k1) key: the
ledger 9 authority accepts both, so a member can sign from a hardware module or a cloud key service.

**Why not one key.** One key is one point of loss and one point of decision. Lost, the contract can
never take new keys; held alone, one person can change what the contract verifies. Two of three
survives the loss of any single key and needs two holders to agree to any change.

**Regulatory basis.** The record has to outlive toolchains and issuers:
- Implementing Regulation (EU) 2025/1707, Article 17(4): *"The manufacturer shall ensure that EVP
  data are accessible for at least 20 years after the date of manufacture of the vehicle."*
  ([REGULATION.md](REGULATION.md#the-implementing-act))
- Regulation (EU) 2026/1738, Article 13(6)(b)(iii) asks the Commission's implementing act to settle
  *"the availability of the Digital Circularity Vehicle Passport after the manufacturer responsible
  for the fulfilment of the obligations set out in paragraph 4 ceases to exist or ceases its
  activity in the Union"*. That act is due by 14 August 2030 and does not exist yet, so this is the
  direction of travel, not a rule in force
  ([REGULATION.md](REGULATION.md#two-parts-of-article-136-that-shape-the-design)).

Twenty years will outlast many toolchain releases. A contract that cannot take new verifier keys
could only carry a record that long by migrating it to a new address, and a migration is exactly the
point at which a record's history can be broken.

**Rehearsed on Preview, 8 November 2026:** two Schnorr keys and one ECDSA key installed at counter 1;
the chain reports threshold 2 of 3, matching the deploy record.

**Exercised the same day.** A later update travels as a proposal: a file stating the update in
readable parts, which each member's tool rebuilds and signs over the ledger's own `dataToSign`
(`scripts/maintenance.mjs propose|sign|submit`, `scripts/lib/maintenance9.mjs`). Nobody signs a
blob someone else computed, and any edit after signing invalidates every signature. The first one
inserted the six read circuits of [D33](#settled) into the live contract: signed by one Schnorr and
one ECDSA member, counter 1 to 2, block 19822, 5.49 DUST. The executed proposal, signatures
included, is at [`deploy/maintenance/preview/counter-1.json`](../deploy/maintenance/preview/counter-1.json),
so anyone can re-verify it. Removing a key is refused by ledger 9 today
([midnight-node#2375](https://github.com/midnightntwrk/midnight-node/issues/2375)), so the tool
inserts and replaces the authority, and refuses removals until that is fixed.

**Not settled yet:** who holds the three mainnet keys ([Q8](#open)).

### D29: Every state change emits one light event: which record, and what kind of change · 2026-11-08

Ledger 9 contracts can emit events, which the indexer serves with each contract call. Without them, a
reader following a vehicle has to diff contract states between transactions to find out what moved.

**The decision.** Every circuit that changes state emits one standard `Misc` event. Its 32-byte name
is the subject, the vehicle's VIN hash (for registrar governance, the proposal key), and its payload
is two constants: the schema `vinpassport.v1` and the kind of change (`registered`,
`fieldRecorded`, `granted`, and so on; [`scripts/lib/events.mjs`](../scripts/lib/events.mjs) lists
them). The emitting contract comes with the event and the circuit with the call, so a subscriber
filters one vehicle's history by name and reads the details from the ledger at that block. Reads emit
nothing, and a refused call writes nothing and so announces nothing.

**Why so little: measured on 8 November 2026.** A Compact event's bytes are repacked one by one
in-circuit. The first design carried six fields (kind, vehicle, ledger key, value, extra, actor);
proving one writing circuit four ways, in process, on one machine:

| Event | Prover key | Proof time |
|---|---:|---:|
| None | 11 MB | 16.9 s |
| One variable value, in the name (adopted) | 14 MB | 21.7 s |
| Two variable values in the payload | 90 MB | 113.6 s |
| Five variable values in the payload | 180 MB | 228.1 s |

Six fields would have made every write about four minutes to prove, and the keyed build of the whole
contract did not finish in twenty minutes. Constants cost nothing, and the name slot costs about a
third of a payload field. The adopted event adds a few seconds per write.

**The rule: an event carries only what the ledger state already shows.** The subject is a ledger key
(`passports`, or `registrarApprovals`) and the kind is a constant of the contract. No writer or
grantee identity, no value, no salt. The first design had printed the raw writer and grantee
identities, which the ledger deliberately keys per vehicle so that one party's writes and grants
cannot be linked across vehicles; a test now snapshots the ledger around every call of a full run and
checks every event's subject against it.

**Corrected 2026-11-27:** `fieldWriter` still stores the writer's identity itself, not a key per
vehicle, so a party's field writes can be linked across vehicles ([ARCHITECTURE.md](ARCHITECTURE.md),
"What holds").

**Basis.** No provision asks for an event stream; it is a reading aid over records the contract
already keeps. The rule is data minimisation, Regulation (EU) 2016/679 (GDPR), Article 5(1)(c):
personal data shall be *"adequate, relevant and limited to what is necessary in relation to the
purposes for which they are processed ('data minimisation')"*
([EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)). An event that adds nothing to the ledger
adds no processing.

**Cost.** Events change every writing circuit, so this version deploys fresh: ledger 9 refuses the
key removal an in-place change would need ([D28](#settled)). Measured on Preview, 9 November 2026:
in a run where the fee price held steady, `registerPassport` paid 0.603 DUST and the other calls
0.319 to 0.321, against 0.590 and 0.307 to 0.311 on the contract without events, about 2 to 4% more.
A fee is cost times the price of the moment, and a price move alone could explain a difference that
size, so the honest reading is that events cost little, not a measured percentage.

**On chain.** The contract at `22723f4a…` emitted 30 events across two runs and one registrar change,
and they name exactly three records: the two vehicle keys and one registrar proposal. The readback
([`scripts/chain-readback.mjs`](../scripts/chain-readback.mjs)) reads them from the public indexer and
checks that each call in a receipt announced itself once, with its circuit's kind, in its own
transaction, and that no event names anything but a vehicle on chain or a recorded proposal.

### D30: Registrar authentication stays knowledge of a secret; in-circuit ECDSA is deferred · 2026-11-08

ECDSA (secp256k1) verification in-circuit would let a registrar's key sit in an HSM or a cloud key
service, with the prover never holding it. Measured on 8 November 2026 by proving the same
registration both ways, in process, on one machine:

| | Secret (today) | ECDSA signature |
|---|---:|---:|
| Circuit size | k = 13 | k = 16 |
| Prover key | 11 MB | 117 MB |
| Proof time | 23.8 s | 166.7 s |
| Proof size | 5.4 KB | 6.4 KB |

The signature check is about seven times slower. The benefit only holds if every registrar action
is signed (register, authorise, withdraw, grant, revoke, and the registrar's own field writes), which
is about ten heavier circuits and close to three minutes of proving per registrar write.

**The decision.** Keep knowledge of a secret. Revisit when a manufacturer requires HSM-held keys, or
when proving gets cheaper (a native proof server instead of wasm). The measurement also confirmed the
path works: a `@noble/curves` signature over the circuit's own SHA-256 digest of the action verifies
in-circuit. No regulatory basis is claimed either way; this is a cost decision.

### D31: Mainnet: a NIGHTGATE grant pays, keys made for it alone, demo vehicles only · 2026-11-29

The build of [D37](#settled) and [D38](#settled) is deployed on Midnight mainnet at
`4055bcab68f44f60635c78125262a7deb0bc5bc3a4d52182ff31f4d71bf21789` (block 3665917), its maintenance
handed to the 2-of-3 committee of [D28](#settled), exercised with a full guided run and read back
13 of 13 ([`deploy/mainnet.json`](../deploy/mainnet.json)). The number was held for [Q7](#open) since
8 November; this answers it, and answers [Q8](#open) for now.

**Fees.** ODATANO turned mainnet submission on for its NIGHTGATE server and issued a mainnet grant
with `allowDeploy` and `allowMaintenance`. Every fee of the deploy, the insert, the handover and the
run was sponsored. The own wallet of [D37](#settled) is off on mainnet
(`VINPASSPORT_SELF_PAY_FALLBACK=off`): a sponsor refusal stops the run instead of reaching for NIGHT
the project does not hold there.

**Keys.** Every mainnet key was made for mainnet alone, never copied from Preview or preprod, and
the scripts refuse to read one from a synced folder: the custody key, the registrar secrets, the VIN
key and the three committee keys, each written to its own store. The custody key lost its power at
the handover. For now one person holds all three committee keys; moving the second and third to
separate holders is what remains of [Q8](#open).

**Rehearsed first.** The procedure ran on preprod the day before, from a clean clone outside any
synced folder with throwaway keys: deploy, handover, the full run, readback. On mainnet it then ran
step for step the same.

**Demo vehicles only.** Every vehicle on mainnet carries a generated demo VIN. Real VINs wait for
legal advice: a vehicle identifier is personal data where it can be linked to a person (EDPB
Guidelines 01/2020 on connected vehicles), and a keyed hash of one on a public chain does not stop
being one.

**Basis.** Euro 7 ([Regulation (EU) 2024/1257](https://eur-lex.europa.eu/eli/reg/2024/1257/oj))
requires the Environmental Vehicle Passport with every new M1 and N1 type from 29 November 2026
(Art. 7(4)) and a passport designed to resist tampering (Art. 4(7)(j)); a passport a manufacturer
issues has to live on a production network, not a test one.

### D32: Registrars change their own set, two approvals per change · 2026-11-08 · **AMENDED** 2026-11-24 by [D38](#settled)

The registrar set used to be fixed at deployment, so adding or removing one meant a new contract,
whose ledger starts empty.

**The decision.** `approveRegistrarChange(add, registrarId)`: a current registrar approves adding or
removing one, proving its identity by its own secret, in a transaction of its own. The second
distinct approval of the same change carries it out. Proposals are named for an epoch that moves on
every change, so approvals given before a change cannot be spent after it. The set may not drop below
two, or it could never change again. Nobody hands a secret to anyone.

**Two powers, two sets of hands.** The maintenance committee ([D28](#settled)) controls what the
contract verifies; the registrars control who registers. Neither can do the other's job.

**What removal means.** A removed registrar keeps its name on the vehicles it registered (that is
the record) and loses the power to act for them: it can no longer write their fields, admit writers
or grant views. Writers it admitted while it was entitled to keep their access. Handing a removed
registrar's vehicles to a successor is not built yet ([Q9](#open)).

**Basis.** Regulation (EU) 2026/1738, Article 13(6)(b)(iii) asks the Commission's implementing act to
settle *"the availability of the Digital Circularity Vehicle Passport after the manufacturer
responsible for the fulfilment of the obligations set out in paragraph 4 ceases to exist or ceases
its activity in the Union"* ([REGULATION.md](REGULATION.md#two-parts-of-article-136-that-shape-the-design)).
A registrar that ceases has to be replaceable without abandoning the ledger. That act does not exist
yet, so this is the direction of travel, not a rule in force.

**Exercised on Preview, 9 November 2026.** Registrars A and B removed registrar D from the contract
at `22723f4a…` with [`scripts/govern.mjs`](../scripts/govern.mjs), each in their own transaction and
each dry run first against the indexer's state. A's approval (block 29162, 0.32 DUST) counted
towards the proposal and changed nothing; B's (block 29247, 0.33 DUST) carried it out. The set is
A, B and C, the proposal is cleared, the epoch is 1, and `isRegistrar` answers `false` for D. Both
approvals are in the deploy record's `registrarChanges`, from which the readback works out the set
the chain should hold.

### D33: Read circuits, so other contracts can ask and a successor can carry a record forward · 2026-11-08

Every answer in this contract's ledger is public, but a public ledger is not a callable one: another
contract cannot read this one's state, only call its circuits. So the contract gains six circuits
that only read: `isRegistered`, `registrarOf`, `commitmentOf`, `holdsAtMost`, `holdsAtLeast` and
`holdsGrant`. None takes a witness and none writes.

**Two rules in them.** "Holds" means a claim against the field's current commitment: a claim key
binds the commitment it was proven against, so recomputing it from the current one finds only a
claim that still holds, and a claim about an overwritten value is not found. And an unknown vehicle
or field answers `false` rather than refusing, so a calling contract can branch on the answer.
`holdsAtMost(v, f, 150000)` is true only for that exact proven claim; the contract does not infer
"at most 200 000" from it.

**Why now.** `commitmentOf` is how a record can move to a successor contract without anyone
trusting a copy: the successor is handed a value and its salt and checks them against this
contract's commitment in the same transaction. That serves the same access period as [D28](#settled):
Implementing Regulation (EU) 2025/1707, Article 17(4), *"The manufacturer shall ensure that EVP data
are accessible for at least 20 years after the date of manufacture of the vehicle."*
([REGULATION.md](REGULATION.md#the-implementing-act)). The `holds` circuits let another application
require a passport claim in its own transaction, which is the composability Midnight's ledger 9
cross-contract calls open up.

**Added in place.** The six circuits change no existing circuit: the ten proving circuits compile
to byte-identical ZKIR and verifier keys, checked before anything was proposed. So the committee
inserted their keys into the live Preview contract ([D28](#settled)), and that contract is now this
build, with no redeploy and no record left behind. One call to `holdsAtMost` was then accepted by
the chain, answering `true` for the recorded run's vehicle (block 19862, 0.29 DUST).

**Called by another contract, 8 November 2026.** A demo listing contract
([`contracts/listing`](../contracts/listing/src/listing.compact)) lists a vehicle only if this contract
holds a current claim that the odometer is at most 150 000 km. It asks through a cross-contract
call, so the answer and the listing are one transaction: on Preview, block 20774, two calls
(`list` on the listing, `holdsAtMost` here), 0.42 DUST, proven in process. The Compact runtime
checks that the module it calls is the code deployed at the address, by verifier key, which this
contract passes because its build is exactly what the chain holds since the upgrade above.

**Again on the current contract, 9 November 2026.** After the events and governance build deployed
at a new address ([D34](#settled)), a new listing (`59cca746…`, block 30043) was deployed trusting it,
and listed the complete guided run's vehicle in block 30071: one transaction, two calls, 0.42 DUST.
The listing's own code did not change; `holdsAtMost` kept its verifier key across the two builds.

### D34: A deploy is fitted to the block before it is sent; one too large goes in steps · 2026-11-09

The ledger caps what one block may write to state. Preview's ledger parameters, read live from the
public indexer, set `block_limits.bytes_written` at 50,000 modelled bytes, and a deploy writes every
verifier key it carries into the contract's state. On 9 November 2026 the node refused the
eighteen-circuit deploy of the events and governance build as larger than a block allows (error
1010), before inclusion, so nothing was charged.

**Measured against the live parameters, before the fee is added:**

| Transaction | Share of `bytes_written` |
|---|---:|
| All 18 circuits in one deploy | 92.6%, refused once the fee was added |
| 10 circuits, as many as the 8 November deploy carried | 57.6% |
| The 11 circuits that write | 62.2% |
| The 7 read circuits as one maintenance insert | 25.5% |

**The decision.** [`scripts/deploy.mjs`](../scripts/deploy.mjs) measures every deploy against the live
limits and sends nothing above 65% of any of them ([`scripts/lib/deploy-fit.mjs`](../scripts/lib/deploy-fit.mjs));
the margin is for the fee, which adds two DUST spends. A deploy above it goes in steps: the circuits
that write first, so the contract takes writes from its first block, then the read circuits as
verifier-key inserts by the maintenance authority. Before the handover that authority is the custody
key, which holds it from deploy until the committee takes over ([D28](#settled)); after the handover
the same inserts are a committee proposal. The deploy record names what is still pending until the
last step lands, and each step's signed proposal is kept under
[`deploy/maintenance/preview/`](../deploy/maintenance/preview/), one directory per contract.

**On Preview.** The contract at `22723f4a…` was deployed with the 11 writing circuits in block 28785
(14.57 DUST), and the custody key inserted the 7 read circuits in block 28830 (6.13 DUST): 20.70 DUST
for the whole build. Mainnet's limits are read the same way when it deploys, not assumed from these.

**Basis.** A ledger rule, not a regulatory one: the block limits in the ledger parameters, which the
node enforces on every transaction.

### D35: A visitor's own wallet calls the contract · 2026-11-09 · **REVERSED**, see [R8](#reversed)
Kept as a numbered stub so D35 is not reused. The decision, its reasoning and its reversal are
recorded in full at [R8](#reversed).

### D36: No one who uses VINPassport meets a wallet · 2026-11-10 · **AMENDED** 2026-11-24 by [D37](#settled)

A Web2 face on a Web3 backbone. A buyer, a dealer, a manufacturer, an authority or a visitor to
passport.vin never connects, holds or sees a wallet, a token or a network fee. Midnight is the
backbone: it proves and records, and the project's own wallet pays every fee in DUST generated from
NIGHT it holds ([D24](#settled)). Every payment for the service goes through fiat routes
([D5](#settled), [D14](#settled)); there is no crypto payment path.

> **AMENDED 2026-11-24 by [D37](#settled):** a NIGHTGATE sponsor now pays each fee under our
> grant, and the project's own wallet pays only a call the sponsor did not take. Nobody who uses
> VINPassport meets a wallet either way.

**What it removes.** The wallet page ([R8](#reversed)), its engine and its two CI checks, retired
the day after they were built. `/wallet/` forwards to Developers, which names the live contract.
A test holds every page to this: none looks for a wallet extension or ships the code to talk to one
(`test/app/evidence-pages.test.mjs`).

**What it does not remove.** The project's own wallet and the tooling that runs it (deploy, DUST,
maintenance): that is the backbone, and no customer sees it. A developer who clones the repository
runs the chain tooling with a wallet they fund themselves, outside any page.

**Why.** It is the promise [D13](#settled) and [D24](#settled) already make: the people VINPassport
serves should not need to learn crypto to check or sell a vehicle, and a page that offers a wallet,
even an optional one, says they might. The contract stays verifiable without one: Developers names
its address, and anyone can read it back from the public indexer.

**Basis.** A commercial choice: no provision requires or prohibits a wallet.

### D37: Fees are paid by a NIGHTGATE sponsor, the own wallet stands by · 2026-11-24

`@odatano/nightgate-tx` (0.25.0 when decided, 0.26.0 now) runs on ledger 9 and pins the same
Midnight versions as this package, so it is back in the run path. Every contract call of a run is built, proven and signed in
this process (`scripts/lib/sponsor9.mjs`) and handed to a NIGHTGATE server without a fee
(`sponsorUnbound`). The server adds its DUST spend, binds and submits. **Amends [D24](#settled) and
[D27](#settled).**

**Why.** It answers [Q7](#open) for the networks a sponsor serves: the project needs no NIGHT of its
own to run, only a grant. The reason D24 retired the sponsor still holds, so the own wallet stays:
it pays a call the sponsor did not take.

**When the own wallet pays.** Only when the sponsored call cannot have changed the contract: the
build failed before anything was sent, the server refused the start with an answer, the job
failed, or the call failed in its block. A start without an answer, a job the server has to
reconcile, or a call that did not finish in time may still land. The run then stops with the
outcome unknown, keeps the opening of that write in the receipt, and the app server takes no
further run until it is restarted. `VINPASSPORT_SELF_PAY_FALLBACK=off` stops on every sponsor
failure instead.

**Deploys and maintenance too.** The steps of a deploy too large for one block ([D34](#settled)) and
the maintenance updates of the committee ([D28](#settled)) are built here as before and handed over
the same way (`submitPrepared` in `scripts/lib/deploy-fit.mjs`, NIGHTGATE's
`buildDeploySponsorable({ deploy })` and `buildMaintenanceSponsorable({ update })`). The grant then
needs `allowDeploy` and `allowMaintenance`, and a NIGHTGATE sponsor pays an update only for a
contract that grant deployed. Still self-paid: a deploy that fits one block, and
`scripts/ask.mjs`, whose answer comes back only from a call this process submits.

**What the sponsor sees.** The finished transaction without a fee. No witness, value, salt or
registrar secret leaves this process, as with a self-paid call. The builder's own wallet is a fresh
random seed per process: the calls move no coins and the contract knows its callers by their
registrar secrets.

**Configuration.** `VINPASSPORT_NIGHTGATE_URL` and `VINPASSPORT_NIGHTGATE_TOKEN` (an agent token or
a gateway key), from the environment or `_local-tracking/NIGHTGATE.<network>.env`. Without them
everything is self-paid, as before. The grant must name the deployed contract, or be the grant that
deployed it.

### D38: Rights after a registrar leaves, rules fixed by the registrar, majority governance · 2026-11-24

Four changes to the contract, all on the authorisation side. No key derivation changed: slots,
claim keys, writer and grant keys, registrar identities and VIN keys are computed exactly as
before, so receipts and bundles keep their meaning. **Amends [D25](#settled) and [D32](#settled),
answers the mechanism of [Q9](#open).**

1. **A removed registrar's rights can be ended.** `withdrawWriter` and `revokeDisclosure` accept
   the vehicle's own registrar, or any current registrar once the vehicle's registrar was removed
   (`stewardFor`). That registrar can only take rights away. Before, a removed registrar's writers
   and grants could never be ended, because only that registrar could end them and it no longer
   could.
2. **Only the vehicle's registrar creates a field.** Creating a field fixes its rule, and an
   admitted writer could otherwise create the odometer under `neverRises` and then record lower
   readings. A writer records values under the rule the registrar chose. **Amends D25**, which let a
   writer create fields that did not exist yet.
3. **A passport can be corrected or handed on.** `approvePassportChange(vinHash, contentRoot,
   newRegistrar)` gives a registered vehicle a new content root and registrar once a majority of
   the registrars approved the same change. It corrects a wrong registration, replaces one made by a
   registrar that should not have, and hands a removed registrar's vehicle to a successor. Every
   field starts again under the new root, because the slot binds the root, and the earlier history
   stays on the ledger under the earlier slots. Writers and grants are kept per vehicle, so the new
   registrar withdraws the ones it does not want: without a list of writers per vehicle, which would
   change the keys, the contract cannot end them by itself.
4. **A change needs a majority of the current registrars**, not two at every size. With two
   registrars both approve, with four three must. `withdrawApproval` takes back an approval not
   yet carried out. The constructor refuses fewer than two distinct registrars, since the set could
   never change. One epoch counts both kinds of change, so a change carried out spends every
   approval given before it. **Amends D32.**

**Not changed, and stated.** A `neverFalls` field has no ceiling: the registrar who creates it is
answerable for a value that only rises. A writer who rewrites a field under a salt only it knows
locks the other holders out of that field's opening; withdrawing the writer does not undo that,
and `approvePassportChange` is the way back. Approvals of spent epochs stay in
`registrarBallots`; they count for nothing.

### D39: VINPassport issues battery passports; a vehicle's passport still links to its battery's · 2026-12-20

VINPassport issues the battery passport of
[Regulation (EU) 2023/1542](https://eur-lex.europa.eu/eli/reg/2023/1542/oj) for the economic
operator that places the battery on the market, as an operator it authorises in writing
(Art. 77(4)). It covers the three kinds that need one from 18 February 2027 (Art. 77(1)): LMT
batteries, industrial batteries over 2 kWh, and electric vehicle batteries. **Amends the scope note
of [D18](#settled)** and "Where our passport ends" in [FIELDS.md](FIELDS.md), which left the
battery's passport to [NIGHTPASS](https://github.com/ODATANO/NIGHTPASS).

**What does not change.** A vehicle's passport is the vehicle's record. Slot 29
`batteryPassportId` stays the link out, and slot 17 `batteryStateOfHealthPct` stays in the reserve:
an electric vehicle's passport points at its battery's passport and never copies its state of
health, so the two records cannot disagree. That holds whoever issues the battery passport, and it
is how we read the vehicle regulation's duty to interoperate with other passports under Union law
([REGULATION.md](REGULATION.md)). The contract is not changed by this decision. Its scope comment
still describes the vehicle's record, and any change to it waits for a decision of its own.

**Why.** The battery regulation asks for what the vehicle passport already does, so issuing battery
passports reuses the design rather than adding a second one:

| Reg (EU) 2023/1542 | What it asks | What VINPassport already has |
|---|---|---|
| Art. 77(2), Annex XIII points 1 to 4 | Information for the public, for persons with a legitimate interest, and for notified bodies, market surveillance authorities and the Commission | Openings handed over as a bundle for each audience ([D26](#settled)) |
| Art. 78(f), (g) | Rights to introduce, modify or update information restricted; data authentication, reliability and integrity ensured | Writers admitted per record by its registrar ([D25](#settled), [D38](#settled)); every change anchored on Midnight |
| Annex XIII point 4(c), (d) | The battery's status, its number of charge cycles, and negative events such as accidents | The `neverFalls` rule of [D18](#settled): a count that only rises, a status that only moves forward |
| Art. 14(2)(b) | The state of health serves to evaluate a battery's residual value and remaining lifetime | A claim that reveals a bound and never the value, such as "above 90%" |
| Art. 77(7) | A re-used, repurposed or remanufactured battery has a new passport linked to the original's | The same link, never a copy, as slot 29 |
| Art. 77(5) | Open standards, an interoperable format, no vendor lock-in | Apache-2.0 throughout ([D4](#settled)) |

**The access levels do not nest.** The vehicle tiers of D26 do: `authority` sees everything
`trade` sees. Annex XIII does not. Notified bodies, market surveillance authorities and the
Commission see points 2 and 3 (Art. 77(2)(b)) besides the public point 1, while one battery's own
data under point 4 is "accessible only to persons with a legitimate interest". A bundle carries the
openings its audience is owed, so the mechanism holds; a battery's tier tags are its own, not the
vehicle's three.

**Where it stands.** Nothing battery-specific is built, and the website's battery page
(passport.vin/batteries/) says so. Four questions stay open before the first battery passport: [Q10 to Q13](#open). The deadline was read
in the consolidated text of 13 August 2026 on EUR-Lex on 20 December 2026; no amendment to
Article 77(1) was in force then.

**Paused 2026-12-20.** The battery side is on hold. The page keeps its address but nothing on
the site links to it and it asks search engines not to index it; the demo dashboard's battery
screens have no way in. Nothing above is withdrawn.

## Reversed

Recorded so they are not accidentally reinstated.

### R1: Ed25519 for sensor signatures · REVERSED 2026-08-21
Previously "Ed25519 is correct for SE chips." **No longer safe.**

Compact has no Ed25519 verification in any version, confirmed at source across six release tags.
Nor is there any in-circuit signature verification at all on mainnet (0.31.x / ledger 8).
`jubjubSchnorrVerify` exists only on the ledger-9 RC line, undocumented and publicly deployed
nowhere. This now stands as a constraint on Compact itself rather than a note about a future phase:
[R5](#reversed) removed the hardware work, so there is no signature spec left to write.

### R2: Seven-portal architecture · REVERSED 2026-08-21
Superseded by D8.

### R3: OEM-first go-to-market · REVERSED 2026-06-04
Superseded by D7.

### R4: Patent as IP moat · REVERSED 2026-08-21
Superseded by D4.

### R5: Hardware as Phase 2 · REVERSED 2026-09-09
Previously the hardware half of [D6](#settled): *"The chips return in Phase 2 to close the trust
gap."* On-device chip proving is **out of scope with no timeline**: not a phase, not a milestone,
and it must not appear as one in the roadmap, the deck, the README, or a conversation.

**Why:** it scheduled work the project has never scoped, sized or costed, and a dated phase reads as
a commitment. Nothing about the hardware was ever wrong; what was wrong was putting a number on it.

**What replaces it:** the trust gap closes at the **writer**, not the sensor. A value committed by a
party already accountable for it, such as a registry, a tester or an insurer, writing under an accountable
identity, with marking that lets a verifier tell such a write from a self-declared one. That is a
data-relationship problem before it is a cryptographic one. See the trust-gap section and the scope
notice in [ARCHITECTURE.md](ARCHITECTURE.md).

**Not reversed:** chip-free with no hardware root of trust, which is now the whole of
[D6](#settled). Sensor attestation stays true as a statement about what *would* also close the gap;
it is not a plan, and it does not get a date.

**Consequence:** the Phase 2 section of [ROADMAP.md](ROADMAP.md) is rewritten rather than deferred.
Its simulated secure element, curve-agile signature spec and ledger-9 in-circuit verification design
are removed outright.

### R6: Independent dealers as the beachhead · REVERSED 2026-09-08
Previously [D7](#settled), taken 2026-06-04 on external ICP review. Superseded by the four-stage
regulatory cascade: **manufacturers first**, then manufacturer dealerships, then the second-hand
trade, then vehicle users.

**Why:** D7's own reasoning was that 2026/1738 pushes ELV and circularity data through dealers
"well before the 2032 passport deadline". That is still true, but it is not the *first* binding
date, and the first binding date lands on someone else. Euro 7
([Regulation (EU) 2024/1257](https://eur-lex.europa.eu/eli/reg/2024/1257/oj)) requires an
Environmental Vehicle Passport with every new M1/N1 type from **29 November 2026**, and that
obligation is the manufacturer's. The party facing the earliest deadline leads.

**Citation status, and it is not clean.** The regulation and the date are recorded here; the
*article* within Euro 7 is not, because it has never been read against the Official Journal text the
way every 2026/1738 citation now has been. This project has twice shipped a wrong article number,
both times plausible, both times caught only by reading the primary source; see the *"Not the
passport"* warning in [REGULATION.md](REGULATION.md). Euro 7 has **no entry in REGULATION.md at
all**, which by this project's own rule makes the cascade's founding date an open question rather
than a settled citation. Closing that is the next regulatory task, and it is a real gap in this
reversal, not a formality.

**Relationship to [R3](#reversed):** R3 reversed OEM-first *in favour of* D7, so this partially
reinstates a direction R3 rejected. That is not a circle, and the difference matters. R3's objection
was that OEMs are hard to reach, slow, and not the party feeling the pain, all true of a
product-led pitch. Regulation supplies what was missing: a dated obligation a manufacturer cannot
decline. This is regulation-led, and it does not reinstate the OEM *pitch* R3 threw out.

**Dealers are not abandoned.** They move from stage one to stage two and three of the cascade, and
D7's reasoning about their liability and reachability holds there unchanged.

---

### R7: Tier redaction in a service, with a query guard · REVERSED 2026-10-31
Previously the enforcement model in [ARCHITECTURE.md](ARCHITECTURE.md), "Disclosure tiers", and
two ROADMAP Phase 1 items: a `passport-service.ts` that shaped each answer to the caller's tier and
refused queries probing columns the caller could not see. Never built. Superseded by
[D26](#settled): the service would have held every value in the clear, and the site has nowhere to
run it. **The tier table itself is not reversed**; it carries into D26 as the policy.

### R8: A visitor's own wallet calls the contract · REVERSED 2026-11-10
Previously [D35](#settled), taken 2026-11-09. Reversed the next day by [D36](#settled): VINPassport
asks no one for a wallet. The page, its engine (`site/assets/wallet-engine/`,
`scripts/lib/wallet-browser.mjs`), its build and its two CI checks are removed, and `/wallet/`
forwards to Developers. The decision as it stood is kept below, so it is not rebuilt by accident
and what it found is not lost.

The hosted chain demo has needed a server holding a funded wallet since [D24](#settled), and that
host is gone. Midnight.js 5 and the DApp Connector API 4 let a page hand a transaction to the
visitor's own wallet instead.

**The decision.** `/wallet/` finds the Midnight wallets on the page (1AM, Lace),
connects to the one the visitor picks, and asks the deployed contract one question,
`isRegistered`. The wallet proves the call when it can (`getProvingProvider`; the page hands it the
circuit's keys and ZKIR on request), balances it, pays the fee in the visitor's DUST and submits
it. No server of ours is involved, and the page never holds a key, a seed or a credential. Every
artifact the page serves is checked in the browser against the compiler manifest whose hash the
deploy record pins, so a key that is not the deployed one is refused before any wallet sees it.

**Why one read circuit first.** A circuit can be offered only if the site serves its prover key,
and the wallet receives that key with every proof:

| Circuits | Prover key each |
|---|---:|
| `isRegistered`, `isRegistrar`, `registrarOf` | 224 KB |
| `commitmentOf`, `holdsGrant` | 11 MB |
| `holdsAtMost`, `holdsAtLeast`, `registerPassport` | 22 MB |
| the other writing circuits | 45 to 90 MB |

GitHub Pages does not serve Git LFS files, git refuses files over 100 MB, and a published site is
capped at 1 GB ([LFS](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage),
[Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)).
This site deploys from a workflow artifact, so larger keys can be added there later without
entering git; the 224 KB key ships now. Lace proves through a proof server on the visitor's own
machine, 1AM in the page or through its own service
([Midnight's wallet integration notes](https://docs.midnight.network/sdks/community/wallets/community-wallets-integration)).

**Checked so far.** In Node, against the live Preview indexer, with a stand-in wallet that proves
from the page's key material and stops at balancing: the page builds a proven `isRegistered` call to
the contract, 4,278 bytes, nothing submitted (`scripts/check-wallet-path.mjs`,
then weekly in CI). In Brave: the engine loads (the Ledger 9 runtime only, about 13 MB), reads the
contract from the indexer, runs the circuit and serves the wallet the key, verifier key and ZKIR,
each verified against the manifest. Not yet checked: a real wallet extension submitting the call,
which needs a visitor with 1AM or Lace on Preview and DUST.

**Found on the way.** A browser's native `fetch` refuses to run as another object's method, and
the Midnight.js artifact provider calls it that way; the page always hands it a bound wrapper. A
wallet's bech32m keys are decoded with `Buffer`, which browsers lack; the engine sets it before
Midnight.js loads. The provider fetches each artifact three times per call: harmless at 224 KB,
to be cached before a 45 MB key is offered.

**Basis.** No provision asks for it; it removes the server [D24](#settled) depended on.

## Open

| # | Question | Blocks | Owner |
|---|---|---|---|
| Q4 | Is SAP CAP acceptable as a permanent dependency? | Everything downstream | Us, inherited from D1, worth being deliberate about |
| Q5 | Proving cost at width 32 versus 16 | Whether D15 holds under real cost | Phase 0 measurement |
| Q6 | Fiat provider: merchant of record or direct? | Billing build | Deferred to Phase 1, turns on EU VAT |
| Q7 | **Answered 2026-11-29 by [D31](#settled).** Mainnet DUST source: ODATANO's NIGHTGATE grant on mainnet pays every fee, as on Preview and preprod ([D37](#settled)) | Nothing now | Us, with ODATANO |
| Q8 | Who holds the three mainnet committee keys of [D28](#settled), on which devices, and with what recovery path. Since the deploy ([D31](#settled)) one person holds all three, each on its own store; the second and third move to separate holders next | Spreading the committee | Us |
| Q9 | How a removed or ceased registrar's vehicles pass to a successor ([D32](#settled)): approved by the registrars, by the vehicle's keeper, or both; 2026/1738 Art. 13(6)(b)(iii) leaves it to an implementing act not yet adopted. The mechanism exists: a majority of the registrars approves the hand-over ([D38](#settled) 3); who must agree is the open part | A registrar leaving with vehicles registered | Us, with counsel |
| Q10 | Does a battery passport live in the deployed contract or in a deployment of its own? It is keyed by the battery's unique identifier, not a VIN, and its fields are those of Annex XIII ([D39](#settled)) | Building battery passports | Us |
| Q11 | Which issuing agency's code the unique identifier carries. Art. 77(3) requires ISO/IEC 15459-1 to -6: the maker's own, or one VINPassport holds | The first battery passport | Us, with each maker |
| Q12 | What Art. 77(8) asks of a public ledger: a passport "shall cease to exist after the battery has been recycled", while commitments already anchored stay on chain. The openings are off chain and can be deleted; whether that is enough is the question. Art. 78(e) also keeps a passport available after its operator ceases, as [Q9](#open) asks for vehicles | The end-of-life step | Us, with counsel |
| Q13 | Who has a legitimate interest, and to what extent they may download, share and re-use: the implementing act of Art. 77(9), due by 18 August 2026. Secondary reports on 20 December 2026 describe it as a draft, not yet confirmed in the Official Journal ([eudigitalproductpassport.org](https://eudigitalproductpassport.org/updates/battery-passport-access-rights-implementing-act-delay), [productpasses.com](https://productpasses.com/blog/battery-passport-access-rights-2026)). Also unread: the interface of the registry the identifier is uploaded to (Art. 77(10)) | The battery tier tags | The Commission; we follow it |

### Resolved

**Q3: "Which Buildathon wave to target?" All three, entered at Wave 1. Settled 2026-09-18.**
Worth recording how late this is, because the delay cost something. Wave 1 was submitted on
9 September and closed on the 16th while Q3 still sat in the Open table. Nothing was blocked by
that in practice (the work happened anyway), but two things followed from it. [ROADMAP.md](ROADMAP.md)
opened by saying dates attach once Q3 is settled, so it never took dates. And with no wave
boundaries in the plan, nothing was ever sequenced against the judging rubric,
which weights Engineering and QA at 55% combined. The final eight days of Wave 1 went to
regulation citations, deck corrections and a README: real work, but almost all of it inside the
10% Communication band, during the only week left to move the 55%.

The answer now: enter every wave. Each is judged fresh on progress made inside its own window, so
a weak wave is not a handicap and a strong one is not credit carried forward. Wave 2 runs
27 September to 17 October; Wave 3 closes 30 November 2026, 15:00 UTC, judged to 15 December (the organiser moved it after this was first written). The wave plan left this repository after judging closed on 15 December 2026.

**Q1: "Will ODATANO consider Merkle depth 5 (32 slots)?" YES, shipped 2026-08-22.**
NIGHTGATE 0.19.0 introduced `attestation-vault-32`, and `@odatano/dpp-sdk@0.2.0` exposes
`VAULT_SLOT_WIDTHS = [8, 16, 32]`. Asked on the 21st, answered by a release on the 22nd, which is not on our
account. See [D15](#settled).

**Q2: "Does a custom panel need an `attestation-vault` change?" Reframed, not needed.**
A registered contract now carries a `slotWidth` and the surface sizes itself from it. We select a
lineage by name (`compiledArtifactRef: 'attestation-vault-32'`) rather than modifying a contract.
