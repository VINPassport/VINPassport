# Roadmap

The work is ordered in **phases**, by dependency: what has to exist before what. They are the
product, and they do not care about deadlines. What comes next is first.

## Next: pilots on mainnet

Since 15 December 2026 new builds are tried on preprod first and then go to mainnet; Preview is retired once
the next build is live on preprod.

- [ ] The next build carries contract changes agreed with ODATANO: refuse a root a vehicle has used
      before (a predecessor map keyed by hash(VIN, root), which also lets a reader walk the root
      history); two event kinds, a re-root and a registrar-only change; and an approval event under
      the VIN
- [ ] Deploy it on preprod with our own keys, then retire Preview
- [ ] First pilot partners, on test vehicles; real VINs only after legal advice
- [ ] Seller workflow for those pilots: the second-hand trade first (rental fleets selling their
      own cars, and dealers), manufacturer dealerships beside it
- [ ] Before anyone checks a real car: the site reads the live chain and matches a typed VIN
      against its keyed vehicle key, through a small service of ours
- [ ] The committee's second and third keys move to separate holders ([Q8](DECISIONS.md#open))
- [ ] An owner identity with consent, and a public directory naming who stands behind each
      registrar and writer identity

---

## Phase 0: A working vehicle passport

**Done when:** a vehicle passport can be registered on Midnight preprod, panel fields recorded as
private state, and threshold and integrity claims proved in-circuit without any value ever being
disclosed, reachable end-to-end from a browser.

The centrepiece is `contracts/vinpassport_passport.compact` (D16). Readings are witnesses; only
commitments reach the ledger. **Compile in WSL2**: Compact has no native Windows binary.

### Contract surface

| Circuit | Does | Private state |
|---|---|---|
| `registerPassport` | Anchor a vehicle's content root | n/a |
| `initialiseField` | Create a panel field and fix its integrity rule for good | The opening value |
| `recordField` | Write a new value, proving the caller knows the current one and that the change respects the field's rule | Both values |
| `proveFieldAtMost` | Prove a hidden value is at or below a bound | The value |
| `proveFieldAtLeast` | Prove a hidden value is at or above a bound | The value |

Role-scoped disclosure is Phase 1, in the service layer and NIGHTGATE's on-chain grants, not a
circuit here.

> **Rewritten 2026-08-31.** This list was the CAP-era plan and had drifted badly: it still called
> for scaffolding that [D20](DECISIONS.md#settled) removed, and left items unticked that shipped
> weeks ago. Ticks below are verified against the repository, not remembered.

- [x] Verify the [FIELDS.md](FIELDS.md) checklist against installed `@odatano/*` packages:
      24 assertions in `test/sdk-assumptions.mjs`, run by `npm test`
- [x] ~~CAP scaffold~~, ~~`nightgate-fetch-keys attestation-vault-32`~~, ~~`db/vehicle-schema.cds`~~
      **Dropped by [D20](DECISIONS.md#settled)**: no CAP application, and we deployed our own
      contract rather than registering a vault. Returns as Phase 1 service-layer work
- [x] `PROVABLE_FIELDS` registry, 32 slots per FIELDS.md: layout settled (26 used, 6 reserved);
      5 wired end to end, the rest documented but not yet exercised
- [x] Canonicalisation and anchoring path: `contentRoot` over the salted panel
- [x] Predicates end to end: `proveFieldAtMost` / `proveFieldAtLeast` land on preprod, and a
      claim that cannot hold is refused in-circuit and reported rather than hidden
- [x] The verification surface: `site/verify/`, QR to verdict, mobile, no login. (Built at
      `site/verify/`, not the planned `app/scan/`)
- [x] Seed data and a demo scenario: `npm run demo:export` regenerates `site/verify/` from the
      real compiled circuits, so the committed fixture cannot drift from the contract
- [x] Fee funding: **not** the planned treasury pool. A NIGHTGATE sponsor pays under our grant
      ([D37](DECISIONS.md#settled)); one wallet of our own, self-renewing DUST from registered
      NIGHT, stands by ([D24](DECISIONS.md#settled)). Per-organisation sessions, and the
      attribution that comes with them, are Phase 1
- [x] **Measure DUST cost per anchor and per proof, batched versus unbatched.** DONE
      14 Oct, and it reversed the assumption this plan was built on: batching is
      fee-neutral for register+init (0.3%) and costs **15% more** for two proofs, because
      a fee tracks the work rather than the number of transactions. BUILD-SCOPE is
      corrected. Width 32 versus 16 remains unmeasured. The original note on why the
      balance-diff approach failed is kept below, because the trap is still a trap:
      gates all pricing; see [BUILD-SCOPE.md](BUILD-SCOPE.md). **Not yet measured to a number worth
      pricing from**, and the reason is worth writing down so the next attempt does not repeat it:
      the wallet balance either side of a fee measures the dust *note* the balancer consumed, not
      the fee, and the change returns a stage later. Within one run that reads as a convincingly
      tight spread (under 2% across five stages) while two runs of the identical five-stage
      workload differ by 2.4x (2.89e17 vs 7.02e17 per stage) purely because the balancer picked
      differently sized notes. The whole-run delta is no better: DUST regenerates faster than an
      idle sample predicts, so one of those runs ended with *more* dust than it started with. The
      indexer's `fee` field is a placeholder (it reports 1). A run consumes notes totalling
      1.4e18-3.5e18 SPECKs and the true fee is somewhere below that; closing this needs the
      per-transaction spend decoded from the `DustSpendProcessed` ledger event, not a balance diff.
      Fees are charged per *transaction*, not per call, so batching two calls into one still halves
      the per-call cost whatever the absolute number turns out to be
- [ ] `contentSaltSeed` persistence **with a tested restore path**: a run seeds its salts per run
      and hands them to the holder in the receipt; there is no long-lived seed to restore yet

**Explicitly not in Phase 0:** billing, hardware, tiered disclosure UI, the console beyond a rough
form, Cardano, mainnet.

Sponsoring and cost measurement come **before** polished UI. If the unit economics do not work, the
UI is wasted effort.

One predicate working end to end demonstrates more than six half-wired ones. Start with the claims
a buyer actually asks (never written off, no reported accidents) because they are a single circuit
call each and they exercise the whole path: canonicalise, anchor, prove, submit, verify.

## Phase 1: Tiered disclosure and a real audience

**Done when:** three distinct viewers see three genuinely different views of the same vehicle, each
checked against the ledger, and a vehicle's registrar can record on-chain which tier a viewer was
entitled to.

Rewritten 2026-10-31 by [D26](DECISIONS.md#settled) and [R7](DECISIONS.md#reversed): tiers are
bundles the holder hands over, not redaction in a service, so the service-side items are gone.

- [x] A tier on every field in the registry ([FIELDS.md](FIELDS.md#who-sees-a-field-disclosure-tiers),
      `scripts/lib/tiers.mjs`, `site/verify/fields.json`)
- [x] Disclosure bundles by tier: the builder refuses a field above the tier, the verifier reports
      every field a bundle opens and flags any above its declared tier (`scripts/disclose.mjs --tier`)
- [x] A `public` bundle opens nothing above `public`, held by a test against real ledger state
- [x] Browser check of a bundle: one vehicle, three audiences, at `/disclose/` (linked from `/verify/`),
      against the demo ledger. The preprod redeploy has happened (our contract `ae25d201…`,
      27 November 2026), and the preprod sample bundles follow its full guided run
- [x] `grantDisclosure` and `revokeDisclosure`, by the vehicle's registrar (revoking also by any
      current registrar once that registrar was removed, [D38](DECISIONS.md#settled)), with a guard
      test per assert and the mutation harness re-run; a bundle may name its audience and the reader reports the grant.
      On preprod after the redeploy
- [ ] Consumer viewer: the buyer-facing scan
- [ ] Remaining predicates: accident count, recycled content, battery health
- [ ] Auth strategy and HTTP security middleware (NIGHTGATE provides neither)

## Phase 2: Provenance of the writer

**Done when:** a reading written by an accountable source can be distinguished from a self-declared
one, and the difference is visible to a verifier.

> **Rewritten 2026-09-09 by [R5](DECISIONS.md#reversed).** This section previously scheduled a
> simulated secure element, a curve-agile hardware signature spec, and an in-circuit verification
> design against ledger 9. On-device chip proving is out of scope with no timeline, so those items
> are removed rather than deferred. What remains is the half that was never about hardware.

- [x] Writer identity in-circuit: DONE 10 Oct 2026. `registrarIdOf(registrarSecret())` derives
      the identity from a witness secret and compares it against `allowedRegistrars`,
      set at deployment and changed since only by a majority of the current registrars
      ([D32](DECISIONS.md#settled), [D38](DECISIONS.md#settled)). Never `ownPublicKey()`, which a caller controls. Closes
      [D23](DECISIONS.md#settled) item 1
- [ ] Provenance marking: an authoritative-source write distinguishable from a self-declared one,
      and rendered as such on the verification surface rather than left in the data
- [ ] One authoritative source actually writing: a registry, a tester or an insurer, under an
      identity a verifier can hold accountable

This is the differentiator, and it is deliberately last because Phases 0 and 1 must stand alone
first. It is a data-relationship problem before it is a cryptographic one: the hard part is finding
a source willing to write, not a circuit that checks a signature.

## Phase 3: Interoperability

- [ ] Battery passport join via slots 17 and 29: the regulation's interoperability clause, working
- [ ] NIGHTPASS composition demo
- [ ] EU DPP Registry enrolment path

---

## Ordering principles

**Verify before building.** Every architectural claim in these docs comes from reading ODATANO's
public repositories, not from running them. Phase 0's first task is confirming the assumptions.

**One predicate working beats six wired up.** A single end-to-end proof exercises canonicalisation,
anchoring, proving, submission and verification. Breadth without that is scaffolding.

**Do not claim fraud prevention.** Not in Phase 0, not in Phase 1, and not as something a later
phase delivers: no phase on this roadmap prevents fraud. What they do is make it *attributable* and
make rollbacks *detectable*. That is a real and defensible claim. Prevention is not, and overclaiming
to a buyer or a partner is how credibility is lost.
