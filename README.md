<div align="center">
  <img src="site/assets/vinpassport-header.png" alt="VINPassport" width="750"/>
  <p><strong>A Digital Circularity Vehicle Passport built on Midnight's zero-knowledge blockchain.</strong></p>
  <p>Prove what a vehicle is. Reveal only what the asker is entitled to see.</p>
  <p><em>Euro 7 binds new M1 and N1 types on <strong>29 November 2026</strong>. The circularity passport follows in 2032.</em></p>
  <p>
    <a href="https://passport.vin/"><b>Website (Live Demo)</b></a> ·
    <a href="https://passport.vin/how-it-works/#explained"><b>Explainer video</b></a> ·
    <a href="https://passport.vin/deck/"><b>Slide deck</b></a>
  </p>
  <p>
    <a href="https://github.com/VINPassport/VINPassport/actions/workflows/ci.yml"><img src="https://github.com/VINPassport/VINPassport/actions/workflows/ci.yml/badge.svg" alt="CI"/></a>
    <a href="https://github.com/VINPassport/VINPassport/actions/workflows/compile.yml"><img src="https://github.com/VINPassport/VINPassport/actions/workflows/compile.yml/badge.svg" alt="Reproducible build"/></a>
    <a href="https://github.com/VINPassport/VINPassport/actions/workflows/pages.yml"><img src="https://github.com/VINPassport/VINPassport/actions/workflows/pages.yml/badge.svg" alt="Site deploy"/></a>
  </p>
</div>

---

### Live on Midnight mainnet (ledger 9)

| | |
|---|---|
| **Contract address** | `4055bcab68f44f60635c78125262a7deb0bc5bc3a4d52182ff31f4d71bf21789` |
| **Deployed** | 29 November 2026, by VINPassport with keys made for mainnet alone and held outside any synced folder, in two steps ([D34](docs/DECISIONS.md#settled)): 11 circuits in block **3665917**, then the other 9 inserted by our custody key in block **3665924** |
| **Deploy transaction** | `3a451b0398e0d0520c0dd135c7d7cc5a8933e547e68e7ddfdf3f106a39e73fd3` |
| **Exercised on chain** | full passport run on a demo vehicle, 14 transactions in blocks 3665963 to 3666346, one claim refused in-circuit and not submitted; read back **13 of 13** against its receipt, including its events |
| **Fees** | every one paid by ODATANO's NIGHTGATE sponsor on mainnet ([D37](docs/DECISIONS.md#settled)): the deploy, the insert, the handover and the 14 calls |
| **Registrars** | our four, A to D, made for mainnet and named in the record |
| **Maintenance authority** | our 2-of-3 committee (two Schnorr keys, one ECDSA), handed over from the custody key (counter 2, [D28](docs/DECISIONS.md#settled)) |
| **Rehearsed first** | the whole procedure ran on preprod on 28 November 2026, from a clean clone with throwaway keys: deploy, handover, the full run, readback |
| **Demo vehicles only** | real VINs wait for legal advice: a keyed vehicle identifier on a public chain is still personal data under EU guidance |
| **This repository** | The build at that address (`buildId` `f4b451e98c848285`, compactc 0.36.0), the same as on preprod; the deploy checked every inserted key on chain against it, and the insert's signed proposal is at [`deploy/maintenance/mainnet/4055bcab68f44f60/`](deploy/maintenance/mainnet/4055bcab68f44f60/) |
| **Check it yourself** | [`deploy/mainnet.json`](deploy/mainnet.json); the query under [Evaluating this repository](#evaluating-this-repository) reads it with a free Blockfrost project id for mainnet |

### The same build on Midnight preprod (27 November 2026)

| | |
|---|---|
| **Contract address** | `ae25d20140b308a1dc2afdabab4295858c398f9cc6fd36a47df9f2d04cf260cc` |
| **Deployed** | 27 November 2026, by VINPassport with its own keys, in two steps, because all 20 verifier keys write more than one block allows ([D34](docs/DECISIONS.md#settled)): 11 circuits in block **3602844**, then the other 9 inserted by our custody key in block **3602851** |
| **Deploy transaction** | `a210edc14a95923310dfb1109e60eb4f9688d2e9c8021ff647877b23a637d7da` |
| **Exercised on chain** | full passport run, 14 transactions in blocks 3602910 to 3603212, one claim refused in-circuit and not submitted; read back **13 of 13** against its receipt, including its events |
| **Fees** | every one paid by a NIGHTGATE fee sponsor ([D37](docs/DECISIONS.md#settled)): the deploy, the insert, the handover and the 14 calls. Our own wallet stood by and paid nothing |
| **Registrars** | our four, A to D: the same identities as on Preview |
| **Maintenance authority** | our 2-of-3 committee (two Schnorr keys, one ECDSA), handed over from the custody key (counter 2, [D28](docs/DECISIONS.md#settled)) |
| **This repository** | The build at that address (`buildId` `f4b451e98c848285`, compactc 0.36.0). Recompiling this tree reproduces all 20 verifier keys byte for byte (checked 27 Nov 2026); the insert's signed proposal is at [`deploy/maintenance/preprod/ae25d20140b308a1/`](deploy/maintenance/preprod/ae25d20140b308a1/) |
| **Check it yourself** | [`deploy/preprod.json`](deploy/preprod.json); `node scripts/chain-readback.mjs` reads it back from the indexer, which needs a free Blockfrost project id |

### Our earlier contract on Midnight Preview (9 November 2026)

It runs the build before [D37](docs/DECISIONS.md#settled) and [D38](docs/DECISIONS.md#settled), stays on chain and still answers. The tag
`preview-2026-11-09` holds the source that drives it.

| | |
|---|---|
| **Contract address** | `22723f4a56a61d2c8f87f7327b8b40cba13612a493ea6282ed6607d9788af7cd` |
| **Deployed** | 9 November 2026, in two steps, because all 18 verifier keys write more than one block allows ([D34](docs/DECISIONS.md#settled)): the 11 circuits that write in block **28785** (14.57 DUST), then the 7 read circuits, inserted by the deploy key, in block **28830** (6.13 DUST) |
| **Deploy transaction** | `bc1a94072237ee6173db865f06d6cc9f034c4aedb7792e12616d9bba90eb0b5b` |
| **Exercised on chain** | full passport run, 14 transactions in blocks 29328 to 29516, 6.13 DUST, one claim refused in-circuit and not submitted; read back **13 of 13** against its receipt, including its events |
| **Events** | every write emits one event naming the vehicle (or the registrar proposal) and the kind of change ([D29](docs/DECISIONS.md#settled)). The public indexer serves 30 for this contract; the readback checks that each call announced itself once, in its own transaction, and that no event names anything but a record |
| **Registrar governance** | registrars A and B removed registrar D, each in their own transaction: A's approval in block **29162**, B's, which carried it out, in block **29247** ([D32](docs/DECISIONS.md#settled)). `isRegistrar` now answers `false` for D |
| **Maintenance authority** | a 2-of-3 committee (two Schnorr keys, one ECDSA), handed over from the deploy key in block **29549** ([D28](docs/DECISIONS.md#settled)) |
| **Called by another contract** | A demo listing contract (`59cca7460496386e192313676ca80c1e88a036f563f1a57d2d200a34709fb364`, block 30043) lists a vehicle only if VINPassport holds a current mileage claim for it, asking through a cross-contract call. One transaction, two calls (`list`, then `holdsAtMost` here), block **30071**, 0.42 DUST ([`deploy/listing.preview.json`](deploy/listing.preview.json); [D33](docs/DECISIONS.md#settled)) |
| **This repository** | The 9 November build (`buildId` `f9859ecfb77e6e74`, compactc 0.36.0, 23 circuits, 18 verifier keys), at the tag `preview-2026-11-09`; the deploy record pins its integrity manifest and verifier-key hashes, and the inserts' signed proposal is at [`deploy/maintenance/preview/22723f4a56a61d2c/`](deploy/maintenance/preview/22723f4a56a61d2c/) |
| **Check it yourself** | [`deploy/preview.json`](deploy/preview.json); Preview's indexer is open, so the query under [Evaluating this repository](#evaluating-this-repository) needs no key |

### The previous Preview contract (8 November 2026)

The build before events and registrar governance, at
`68e25627e92e3e3809be1700d12ac77b32ffd946d2876a1ebe9a6f47bcec48f4` (`buildId` `c3e6e0e8ab4468d6`,
record archived at [`deploy/preview-superseded-1794186437873.json`](deploy/preview-superseded-1794186437873.json)).
It stays on chain and still answers. Two things were shown there first:

| | |
|---|---|
| **Upgraded in place** | Block **19822**: the committee added six read circuits ([D33](docs/DECISIONS.md#settled)) with a proposal signed by one Schnorr and one ECDSA member, 5.49 DUST. Every existing verifier key was unchanged, so no redeploy and no record lost; the signed proposal is at [`deploy/maintenance/preview/counter-1.json`](deploy/maintenance/preview/counter-1.json) |
| **Called by another contract** | A demo listing contract (`ca44281f9667b21c3023ed30de01d21f31a6699cecf2b9cb5f2eaaf8c7532e70`) lists a vehicle only if VINPassport holds a current mileage claim for it, asking through a cross-contract call. One transaction, two calls (`list`, then `holdsAtMost` there), block **20774**, 0.42 DUST ([`deploy/listing.preview-superseded-1794193761228.json`](deploy/listing.preview-superseded-1794193761228.json)) |

### ODATANO's deployments of this build on preprod (24 and 25 November 2026)

Before ours, ODATANO, the author of NIGHTGATE, deployed this same build on preprod with its own
keys and its own sponsor grant, and ran it end to end: `980a3fd62d8dc67c027e057b082a21c429679df2e179b6f18659da3b02f1d665`
(25 Nov, a full run in blocks 3571270 to 3571648; all 20 of its verifier keys match this tree),
after a first one on 24 Nov. Their records are archived at
[`deploy/preprod-superseded-1795791398953.json`](deploy/preprod-superseded-1795791398953.json) and
[`deploy/preprod-superseded-1795600789557.json`](deploy/preprod-superseded-1795600789557.json).

### The earlier preprod contract (ledger 8)

| | |
|---|---|
| **Contract address** | `c9a4733e3d9187e4487014e038a99af16cad0c29fb9fc9fcaa6b0f5350ad10ac` |
| **Deployed** | 1 November 2026, block **3228852** |
| **Deploy transaction** | `7581acbc4822264fe2199f3de739ea11fc2fe283874fe77fc7911c5c149c248d` |
| **Exercised on chain** | full passport run including a disclosure grant, blocks 3229920 to 3230032, one claim refused in-circuit |
| **Contract shape** | 17 circuits: 14 exported, 10 of them provable |
| **Its build** | At the git tag `ledger8-preprod` (`buildId` `a32cf3b309d8a4ac`, compactc 0.31.1), with the tooling that drives it ([D27](docs/DECISIONS.md#settled)) |
| **Its record** | [`deploy/preprod-superseded-1795558430270.json`](deploy/preprod-superseded-1795558430270.json) |

> **Ledger 9.** Midnight mainnet moved to ledger 9 on 6 November 2026, Preview on 7 November and
> preprod on 9 November (block 3348434). This tree builds the contract with Compact 0.36.0,
> Midnight.js 5 and Wallet SDK 2, and reproduces every hash and commitment of the ledger 8 build,
> so receipts and bundles carry over. It was rehearsed end to end on Preview first, then deployed
> on preprod with our own keys on 27 November and on mainnet on 29 November: deploy, the full guided run, readback, sample
> bundles, and the handover of the maintenance authority to a 2-of-3 committee ([D27](docs/DECISIONS.md#settled), [D28](docs/DECISIONS.md#settled)).
> The ledger 8 contract above is still served by the indexer; its build is at the tag
> `ledger8-preprod`.

> **Status: pre-alpha, under active development.** The Compact contract is written, compiles and is
> covered by tests, and the three application surfaces (verification, intake console, proof
> explorer) run against the compiled circuits with one command (`npm run app`). The contract is
> **deployed on Midnight mainnet** (29 Nov 2026, block 3665917,
> [`deploy/mainnet.json`](deploy/mainnet.json)), after the same build on preprod (27 Nov 2026), and has
> been **exercised end to end on chain** on both:
> registration, five field initialisations, a disclosure grant, a delegated update and four
> proven claims, in 14 transactions across blocks 3665963 to 3666346 on mainnet (3602910 to 3603212 on preprod), with a fifth claim
> refused in-circuit because the rule held. The run
> **authorises a dealership to write that one vehicle, has the dealership write it, then takes
> the authorisation back**, so a delegation's whole life cycle is on the public chain rather than
> only in the test suite. The reading the dealership wrote stays written and stays stamped with
> it, because revoking a grant cannot make it untrue that they wrote it. The same dealership is
> **granted the trade view** ([D26](docs/DECISIONS.md#settled)), and that grant outlives the
> withdrawal, as the contract documents. **Nine of the thirteen circuits that write ran in this
> run**; registrar governance ran on Preview, and the other three are covered by the contract tests.
> [`scripts/chain-readback.mjs`](scripts/chain-readback.mjs) reads the address back from the
> public indexer and checks it against the run's receipt: every field's latest commitment and
> the grant are on chain, and neither the VIN nor any salt appears in the contract state.
> The four proven claims cover **all three proof circuits**, including one that
> compares two of the vehicle's own hidden fields and publishes only how far apart they are
> allowed to be.
> The `/demo/` surface and the intake console write **real transactions to the deployed contract**,
> their fees paid by a NIGHTGATE sponsor with our own wallet standing by ([D37](docs/DECISIONS.md#settled)), capped per UTC
> day: on this tree, the preprod contract, under `npm run app:chain`. The hosted copy reports chain runs as unavailable, because the host that
> served them was cancelled on 10 Oct 2026.
> The other pages read committed demo state, so the site
> stays fully functional as a static export. The table under
> [Where this actually stands](#where-this-actually-stands) says exactly what does and does not
> exist today.

## Contents

- [The problem](#the-problem) · [What VINPassport does](#what-vinpassport-does)
- [Quick start](#quick-start) · [Evaluating this repository](#evaluating-this-repository)
- [The contract](#the-contract) · [How privacy is achieved](#how-privacy-is-achieved)
- [Built during Wave 1](#built-during-wave-1) · [Where this actually stands](#where-this-actually-stands)
- [Repository map](#repository-map)
- [Built on](#built-on) · [Documentation](#documentation)

## The problem

Two EU instruments ask for a vehicle passport, and the one that binds first is not the one usually
quoted.

**Euro 7** ([Regulation (EU) 2024/1257](https://eur-lex.europa.eu/eli/reg/2024/1257/oj)) obliges
manufacturers to issue an **Environmental Vehicle Passport** with every new M1 and N1 type from
**29 November 2026**, delivered to the purchaser with the vehicle and made available *"through a
QR code"* or a similar method (Art. 7(4)). The same regulation obliges them to design the vehicle
so as to minimise tampering with, among nine listed systems, the **odometer** and the **passport
itself** (Art. 4(7)(d) and (j)). Every provision in that paragraph was read from the Official
Journal on 14 October 2026 and is quoted in [REGULATION.md](docs/REGULATION.md).

> **What the EVP actually contains, read 18 October 2026.** [Appendix 1 to Annex V of Implementing
> Regulation (EU) 2025/1707](https://eur-lex.europa.eu/eli/reg_impl/2025/1707/oj) lists the
> parameters: approval certificate, make, VIN, date of manufacture, powertrain power, the WLTP
> pollutant values, CO2, consumption and electric range. About **20 discrete values for a
> conventional M1**, all fixed at type approval. **The odometer is not one of them**, and neither
> is accident history, write-off status or service history. The odometer reaches this project
> through the Art. 4(7)(d) anti-tampering duty and the Art. 4(10) lifetime-values regime, not
> through the EVP parameter list, and this repository does not claim otherwise. The mapping against
> our own registry is in [FIELDS.md](docs/FIELDS.md#the-annex-v-alignment-worked-18-october-2026).

The **Digital Circularity Vehicle Passport** follows from **1 September 2032** under
[Regulation (EU) 2026/1738](https://eur-lex.europa.eu/eli/reg/2026/1738/oj), which entered into
force on 13 August 2026 and requires that passport to be *"aligned, interoperable and, where
possible, integrated with other vehicle related environmental passports established under Union
law"*: most obviously the EV battery passport that becomes mandatory in February 2027 under
[Regulation (EU) 2023/1542](https://eur-lex.europa.eu/eli/reg/2023/1542/oj).

So the legal destination is 2032 and the first party under an obligation is a manufacturer on
29 November 2026. That ordering is why this repository is built the way it is: a passport opened
on the production line, carrying a QR code, that refuses a later edit to the odometer.

That mandate creates a conflict. A vehicle passport has to be **verifiable by strangers**: a buyer,
a recycler, a border authority, and simultaneously **confidential**, because a full vehicle history
is commercially sensitive to a dealer and personally identifying to an owner. Publishing the record
solves the first and destroys the second. Keeping it private solves the second and leaves the first
where it is today: trust the seller.

The reason it is worth solving privately is everything downstream of it: title washing,
undisclosed accident history, fabricated service records, mileage fraud, and the ordinary asymmetry
where a used-car buyer has no way to check what they are told.

## What VINPassport does

One canonical vehicle record, anchored once on Midnight. From then on, each party is shown exactly
what they are entitled to and provably nothing more.

The contract in this repository holds a commitment **per field**, each under an integrity rule
fixed when the field is created:

| The question | What the chain learns |
|---|---|
| Register this vehicle's passport | A VIN hash, a content root, and who vouched for it |
| Has it ever been written off? | **No** or the transaction fails |
| Has it ever had a reported accident? | **No** or the transaction fails |
| Record a service, an inspection, a reading | That the field moved **only the way that field may move** |
| Is the mileage under 150,000 km? | **Yes** or the transaction fails |

Every field is held the same way, and each declares its own integrity rule when it is created.
Mileage, accidents, keepers, services and write-off category may never fall. The opposite direction
exists too: a rule that could only ever point one way would not be a rule at all, and nothing would
be fixed at creation.

At no point does a field value itself reach the ledger. Neither does the salt that hides it.
The chain stores a commitment; the claims are proven against that commitment inside a ZK circuit.
That is [tested directly](#how-privacy-is-achieved), not asserted.

### Nobody touches a wallet

A buyer scans a QR code and sees a verdict, *never written off · no reported accidents · one
keeper*, with no app, no account, and no login. A dealer signs in with an email and a password. Neither ever holds a key, a
token, or any cryptocurrency.

Every transaction fee is paid by VINPassport, never by the customer. Every customer payment is
ordinary fiat: card, direct debit or invoice. The blockchain is an implementation detail, and it is
meant to stay one: no page on the site asks for a wallet, and a test holds every page to that
([D36](docs/DECISIONS.md#settled)). See [BUILD-SCOPE.md](docs/BUILD-SCOPE.md).

## Quick start

Requires **Node.js 22.12+**. Nothing else: no Docker, no wallet, no network access, no API keys.

```bash
git clone https://github.com/VINPassport/VINPassport
cd vinpassport
npm install
npm test
```

Expected: **184 contract tests, 463 app tests and 24 SDK assertions, all passing**, in about fifteen
seconds. On a fresh clone one app test skips itself and says why: the script it checks is a local
spike, gitignored, so the clone reports 462 passed and 1 skipped, as CI does.

```
 Test Files  2 passed (2)
      Tests  184 passed (184)

ℹ tests 463
ℹ pass 462
ℹ skipped 1

================ 24 passed, 0 failed ================
```

| Command | What it does |
|---|---|
| `npm test` | Everything below, in one run |
| `npm run test:contract` | The 184 contract tests, against the compiled circuits, including a cross-contract call tree run in memory |
| `npm run test:watch` | The same, re-running on change |
| `npm run test:app` | 463 tests on the application paths: verdicts, the deploy's registrar list and witness set, the runner's per-call wiring, the committee handover and committee proposals, registrar governance bookkeeping against the compiled contract, DUST coin selection, hash parity with the ledger 8 build, the chain-sees panel, the QR encoder and where a scanned code may lead, via `node --test`. **Most import and run product code; a minority assert on what is written in the repository** (that each page carries the shared header and footer, that every page names its content with one `<main>` and offers a way past the header, that every pairing of a text colour and a background clears the contrast floor, that a moved address keeps its query, that a link to a verdict previews as a check and never as a verdict). Both kinds have caught real regressions, but they are not the same kind of evidence and the split is stated rather than averaged |
| `npm run test:sdk` | 24 assertions pinning our assumptions about `@odatano/dpp-sdk` |
| `npm run app` | All three surfaces + the circuits, one dependency-free server |
| `npm run serve:site` | The site statically, as GitHub Pages serves it: no circuits, demo state only |
| `npm run demo:export` | Regenerate `site/verify/` demo ledger by running the compiled circuits, and the three sample bundles in `site/disclose/bundles/` that open it |
| `node scripts/chain-readback.mjs` | Read our preprod contract back from the indexer (a Blockfrost project id, or `VINPASSPORT_INDEXER_URL` for a proxy); with `--receipt`, check a run against it. For Preview, run it from the tag `preview-2026-11-09` |
| `node scripts/export-bundles.mjs --network preview` | Re-read the Preview contract into `site/disclose/preview/ledger.json` (no key needed); with `--receipt`, also the sample bundles. Run it from the tag `preview-2026-11-09`, the build Preview holds |
| `node scripts/export-preprod-bundles.mjs` | The same for the preprod contract, into `site/disclose/preprod/`; it needs a Blockfrost project id, or `VINPASSPORT_INDEXER_URL` for a proxy in front of the same indexer |
| `node scripts/build-og.mjs` | Re-render the link previews (`design/og/*.html` to `site/og/*.png`) in Brave, after a word or number on them changes |
| `node scripts/record-run.mjs <receipt>` | Turn a guided-run receipt into the public recording `/demo/` shows (`site/demo/recorded-run.<network>.json`); it refuses to write if the VIN or any reading survives |
| `npm run compile` | Recompile the Compact contract: **WSL2, macOS or Linux only**, see below |
| `npm run check:facts` | Every figure the site states (circuits, contract tests, guards, verifier keys, field slots, the live contract and its compiler) against its source: `contract-info.json`, this README, the deploy record |
| `npm run check:pages` / `check:a11y` / `check:deck` | The site in Brave: every page loads without throwing and every moved address keeps its query; on every page, real Tab presses reach each control with a visible focus ring, no control is under 24 px on a phone, nothing scrolls sideways from 320 to 1920 px and nothing moves with reduced motion; no deck slide clips. `--base <url>` runs the first two against the live site |
| `npm run check:camera` | The scan page in Brave with a fake camera showing the sample passport's QR code: the button asks for the camera, the code is read in the browser and opens its passport, and a refused camera is explained with the typed box still there |
| `npm run check:upstream` | What moved upstream, read only: pinned Midnight packages against npm, the pinned compiler against its latest release, and the state of every issue a workaround here depends on, with its removal steps ([`scripts/lib/known-issues.mjs`](scripts/lib/known-issues.mjs)) |

On a chain, with a NIGHTGATE grant or a funded deploy wallet (see [Running it on the real chain](#running-it-on-the-real-chain)):

| Command | What it does |
|---|---|
| `node scripts/make-deploy-seed.mjs --network preprod` | Create the deploy wallet's seed outside the repository; prints only the address to fund. Needed only when our own wallet pays, not when a NIGHTGATE sponsor does |
| `node scripts/dust.mjs --network preprod` | NIGHT and DUST in the deploy wallet; `--register` registers NIGHT for DUST, `--split N` splits it into N UTXOs |
| `node scripts/deploy.mjs --network preprod` | Build the deploy and plan its steps; `--submit` deploys, paid by the NIGHTGATE sponsor when one is configured ([D37](docs/DECISIONS.md#settled)), else in DUST from the deploy wallet |
| `node scripts/run.mjs --network preprod` | Plan and simulate the guided run; `--submit` puts it on chain, one call per transaction |
| `node scripts/make-committee-key.mjs --network preprod --member <name>` | Create one maintenance committee member's key; only the verifying key is published |
| `node scripts/maintenance.mjs status --network preprod` | The contract's maintenance authority and circuits as the chain holds them; `handover --submit` hands the authority to the committee |
| `node scripts/maintenance.mjs propose\|sign\|submit` | A committee update: `propose` writes a proposal against the chain's counter, each member `sign`s it on their own machine (the tool rebuilds the update from its readable parts and prints its fingerprint), `submit` checks the signatures and the counter and sends it |
| `node scripts/listing.mjs list --network preprod <vinHash>` | The composability demo: runs the listing's call tree against the live states (`--submit` sends it); `deploy` deploys a listing |
| `node scripts/ask.mjs --network preprod holdsAtMost <vinHash> odometerKm 150000` | Ask the contract one of its read circuits: computed against the indexer's state, or with `--submit` checked by the chain |
| `node scripts/govern.mjs --network preprod --remove D --as A` | One registrar's approval of a change to the registrar set ([D32](docs/DECISIONS.md#settled), [D38](docs/DECISIONS.md#settled)): the dry run shows whether the contract would refuse it, count it, or carry the change out; `--submit` sends it and records it in the deploy record. The approval that makes a majority of the current registrars carries the change: both of two, two of three, three of four |
| `npm run app:chain` | The app with the chain demo on, against the deployed preprod contract (`VINPASSPORT_NETWORK_ID` picks another) |

### The app: every surface, one command

```bash
npm run app        # -> http://localhost:8790
```

| Surface | | Who it is for |
|---|---|---|
| **Home** | `/` | The problem, the mechanism, and what the chain does and does not learn |
| **Compliance** | `/compliance/` | What Euro 7 and Reg (EU) 2026/1738 require and when, with the article behind each date |
| **Scan a vehicle** | `/scan/` | A buyer: scan the QR code with the camera (the browser asks first; the picture never leaves the phone), type the passport code (`VP-XXXX-XXXX`) or the VIN, or paste a link. The VIN is hashed in the browser, so it never reaches a server and never enters the address |
| **Verdict** | `/v/` | What the passport has *proven* and what it has not, read from the ledger. An identifier with no passport is told so rather than answered with another vehicle |
| **Intake console** | `/intake/` | A registrar: fill in the fields, submit, watch the circuits accept and refuse |
| **Proof explorer** | `/proofs/` | An auditor: every claim on the ledger, marked current or superseded |
| **Check a disclosure** | `/disclose/` | A buyer, a dealer and an authority each get a different bundle; every value in it is checked against the ledger in the browser |
| **Live chain demo** | `/demo/` | Anyone: one click writes a real passport to the deployed contract. With no server answering, it shows a recorded guided run instead: our mainnet contract's (29 Nov 2026) by default, the preprod one at `?recorded=preprod` and the Preview one (the 9 November build) at `?recorded=preview` |

`/verify/`, `/guide/`, `/regulation/` and `/console/` are kept as redirects to `/v/`, `/how-it-works/`, `/compliance/` and `/intake/`. They carry the query and the section across, because those addresses were shared and every QR code made before November 2026 encodes `/verify/?v=<key>`. `/wallet/` forwards to `/developers/`: the wallet page is retired ([D36](docs/DECISIONS.md#settled)).

The server is dependency-free Node and runs the **real compiled circuits in-process**: submitting
the console form registers the passport, records the history, and proves the claims. A rollback
update or an unsupportable claim is refused in-circuit, shown as refused, and writes nothing. The
same three surfaces are live statically at **<https://passport.vin/>**, where the
console falls back to producing an intake file for `scripts/intake.mjs`.

All three are plain HTML/CSS/JS with no build step, by decision
([D11](docs/DECISIONS.md#settled)): the audience is a used-car buyer holding a phone.

### Running it on the real chain

A fourth surface, `/demo/`, does the same intake against the **deployed contract**
instead of an in-process ledger: real proving, real DUST fees (paid by a NIGHTGATE sponsor,
or by our own wallet for a call the sponsor did not take, [D37](docs/DECISIONS.md#settled)), real
blocks, and a receipt holding the values and salts that the chain never saw. It is
capped per UTC day and gives every run a fresh random VIN. The intake console carries
the same thing as a submit toggle.

This needs a NIGHTGATE grant or a funded wallet, so it is off unless the server is started with
`npm run app:chain`, which runs against the contract in `deploy/preprod.json`. A plain
`npm run app` is unchanged and needs no secrets. The same run is a command line too:

```bash
node scripts/run.mjs --network preprod            # plan and simulate, submit nothing
node scripts/run.mjs --network preprod --submit   # 14 transactions, about 30 minutes
node scripts/chain-readback.mjs --network preprod --receipt <the receipt it names>
```

On ledger 9 every call is its own transaction, proved and signed in this process with
`@midnightntwrk/zkir-v3`, then handed without a fee to a NIGHTGATE sponsor, which adds its DUST
and submits ([D37](docs/DECISIONS.md#settled)). Without a sponsor, or for a call it did not take,
our wallet balances it through Midnight.js 5 and Wallet SDK 2, paying from at least two DUST coins
([D27](docs/DECISIONS.md#settled)). Our Preview contract runs the 9 November build, which this
tree refuses; to drive it, check out the tag `preview-2026-11-09`. The deploy wallet's
seed, the receipts and every key stay in a directory beside the repository, never inside it.

The pages take the network from the server's status, the recording or the snapshot, never from
their own text: `site/assets/networks.mjs` names each chain, its indexer and its block explorer.
Preview has no explorer to link yet (on 8 Nov 2026 preview.midnightexplorer.com showed no Preview
blocks, and our deploy came back "not found"), so Preview pages print the keyless indexer query
instead of links that would 404. Setting the explorer there turns the links on everywhere.
[docs/DEMO-MODE.md](docs/DEMO-MODE.md) describes the ledger 8 engine, which packed calls into
batches; that engine is at the tag `ledger8-preprod`.

Its demo ledger is **not hand-written**: `scripts/export-demo-state.mjs` runs the real compiled
circuits through a scripted history and exports the resulting public ledger, asserted clean of
every private value. Two vehicles on purpose: one that proved the four buyer questions, and one
whose clean-history proofs would abort in-circuit, so the page must render *not proven* honestly
rather than inferring a "no".

### Recompiling the contract

The compiled output is committed, so the tests and this repository can be evaluated with no Compact
toolchain at all. To rebuild it yourself you need
[Compact CLI 0.5.2 with compiler 0.36.0](https://docs.midnight.network/), which `npm run compile`
names explicitly (`compact compile +0.36.0`), so a change of default compiler cannot silently
change the verifier keys:

```bash
npm run compile
```

**Compact has no native Windows binary, and on Windows `compact` resolves to the built-in NTFS
compression utility instead**: a silent failure that looks like success. Compile in WSL2, macOS or
Linux. See [`contracts/README.md`](contracts/README.md).

## Evaluating this repository

If you are reviewing this (for the Midnight Buildathon or otherwise) this is the shortest path to
seeing whether the claims hold.

**1. The contract compiles.** The committed build carries its own provenance:

```bash
cat contracts/vinpassport/src/managed/vinpassport/compiler/contract-info.json
```

> `"compiler-version": "0.36.0"`, `"language-version": "0.28.0"`, `"runtime-version": "0.21.0"`,
> the ledger 9 line ([D27](docs/DECISIONS.md#settled)). Twenty-six exported circuits: twenty
> proving ones, plus six pure helpers. Seven of the proving ones only read (`isRegistered`,
> `registrarOf`, `commitmentOf`, `holdsAtMost`, `holdsAtLeast`, `holdsGrant`, `isRegistrar`), so
> another contract can ask this one in the same transaction ([D33](docs/DECISIONS.md#settled)); every
> one that writes emits an event naming the record it changed ([D29](docs/DECISIONS.md#settled)), and
> `approveRegistrarChange` changes the registrar set and `approvePassportChange` corrects a passport or hands it to another registrar, each once a majority of the current registrars approve, while `withdrawApproval` takes an approval back ([D32](docs/DECISIONS.md#settled), [D38](docs/DECISIONS.md#settled)). `registrarIdOf` derives a registrar's public identity from a
> secret the chain never sees, `slotOf` derives where a field lives from the
> vehicle, the field and the document root, `writerKeyOf` derives the entry that says a
> given party may write a given vehicle, `grantKeyOf` the entry that records which view a
> given party was granted, and `proposalKeyOf` and `passportProposalKeyOf` the key an approval is
> counted under. All six are exported so a verifier can
> recompute them instead of trusting that we did. `compiler/contract-manifest.json` beside it is
> the compiler's integrity manifest: Midnight.js refuses keys or IR that do not match it, and the
> deploy record pins the manifest's own hash.
>
> **The ledger 9 build computes what the ledger 8 build computed.** Before the old build was
> replaced, every hash, commitment and the full ledger after a scripted run were recorded in
> `test/fixtures/golden-vectors.json`; `test/app/golden-vectors.test.mjs` checks the new build
> against them, so a compiler change that moved any of those values would fail the suite.

**2. The deploys are real.** On ledger 9 the contract is live on **Midnight mainnet**; address,
transaction hash, the build's integrity-manifest hash and every verifier-key hash are committed at
[`deploy/mainnet.json`](deploy/mainnet.json). Mainnet's indexer is served by Blockfrost, so reading
it needs a free project id for mainnet:

```bash
curl -s -X POST https://midnight-mainnet.blockfrost.io/api/v0 -H 'Content-Type: application/json' -H "project_id: $BLOCKFROST_MIDNIGHT_MAINNET" -d '{"query":"{ contractAction(address: \"4055bcab68f44f60635c78125262a7deb0bc5bc3a4d52182ff31f4d71bf21789\", offset: { transactionOffset: { hash: \"3a451b0398e0d0520c0dd135c7d7cc5a8933e547e68e7ddfdf3f106a39e73fd3\" } }) { __typename transaction { hash block { height } } } }"}'
```

> Returns a `ContractDeploy` with that transaction hash in block 3665917, which is what it returned
> when this query was run on 29 November 2026. With the id set, `node scripts/chain-readback.mjs --network mainnet`
> reads the contract back, and `node scripts/maintenance.mjs status --network mainnet` reads its
> maintenance authority and compares both with the record.

The same build runs on **Midnight preprod**, committed at [`deploy/preprod.json`](deploy/preprod.json);
the preprod query further down checks it the same way.

Our earlier contract on **Midnight Preview**, the 9 November build, is committed at
[`deploy/preview.json`](deploy/preview.json). Preview's indexer is open, so this needs no key:

```bash
curl -s -X POST https://indexer.preview.midnight.network/api/v4/graphql -H 'Content-Type: application/json' -d '{"query":"{ contractAction(address: \"22723f4a56a61d2c8f87f7327b8b40cba13612a493ea6282ed6607d9788af7cd\", offset: { transactionOffset: { hash: \"bc1a94072237ee6173db865f06d6cc9f034c4aedb7792e12616d9bba90eb0b5b\" } }) { __typename transaction { hash block { height } } } }"}'
```

> Returns a `ContractDeploy` with that transaction hash in block 28785, which is what it returned
> when this command was last run on 27 November 2026. Before anything submits, the deploy and the
> runner compare the build on disk with the record's manifest and verifier-key hashes, so this tree
> refuses the Preview contract; drive it from the tag `preview-2026-11-09`.

On ledger 8 the contract was deployed to preprod before it moved to ledger 9 on
9 November 2026 (block 3348434); the indexer still serves its state, and its record is
[`deploy/preprod-superseded-1795558430270.json`](deploy/preprod-superseded-1795558430270.json).
That address holds the **build of 1 November 2026**: fourteen exported circuits, ten of them proved, adding the
disclosure grants ([D26](docs/DECISIONS.md#settled)) to the registrar authority and the
per-vehicle writer list ([D25](docs/DECISIONS.md#settled)). We paid the fee ourselves, out of
dust this project's own wallet generates.

> **Whether a build matches that address is checked, not asserted.**
> Each deploy record carries a `buildId`: a sha256 over the compiled `contract/index.js` and
> every circuit `.bzkir`. It is `f4b451e98c848285` for the mainnet and preprod contracts (this tree),
> `f9859ecfb77e6e74` for the Preview contract (the tag `preview-2026-11-09`), and
> `a32cf3b309d8a4ac`, the build at the tag `ledger8-preprod`, for the ledger 8 one.
> The tooling compares its own build against it before anything submits. A circuit's verifier key is fixed at deployment, so a working tree
> ahead of the chain produces calls the node refuses with nothing useful to say, and the check
> turns that into one sentence before a fee is spent. Earlier addresses are kept at
> `deploy/preprod-superseded-*.json` so they can be compared. Ask the public indexer yourself:

```bash
curl -s -X POST https://midnight-preprod.blockfrost.io/api/v0   -H 'Content-Type: application/json'   -H "project_id: $BLOCKFROST_MIDNIGHT_PREPROD"   -d '{"query":"{ contractAction(address: \"ae25d20140b308a1dc2afdabab4295858c398f9cc6fd36a47df9f2d04cf260cc\", offset: { transactionOffset: { hash: \"a210edc14a95923310dfb1109e60eb4f9688d2e9c8021ff647877b23a637d7da\" } }) { __typename transaction { hash block { height } } } }"}'
```

> Returns a `ContractDeploy` whose transaction hash matches the committed record, in block
> 3602844, which is what it returned when this query was last run on 27 November. For the
> ledger 8 contract, the same query with its address and `7581acbc...` returned block 3228852. The offset
> pins the query to that deployment; without it the indexer answers with the contract's *most
> recent* action, which changes as the contract is called.
>
> **On the ledger 8 deploy, the hash in the record is the one the indexer resolves, which is
> not the one the submitter returned.** Our submitter reported `0xa6b2cada...`, kept in the record as
> `submitterReportedId`; the indexer resolves `7581acbc...` for the same deployment. The
> Wave 1 deploy diverged the same way through ODATANO's sponsor, which returned a 33-byte
> identifier the indexer rejects outright as not a transaction hash. Two different submission
> paths, the same divergence, so it is the submission path and not the sponsor. Only the
> resolvable hash is published, because a hash that answers nothing is worse than none.
>
> Midnight retired its own preprod indexer on 2026-10-09 and the Midnight indexer is now
> served by Blockfrost, so the query needs a free Blockfrost project id for Midnight
> Preprod in `BLOCKFROST_MIDNIGHT_PREPROD` (for mainnet, `BLOCKFROST_MIDNIGHT_MAINNET`). A project id is scoped to one network. The
> old host answers HTTP 410 and names the
> [migration guide](https://docs.midnight.network/guides/networks-and-environments).

**3. The tests exercise the real circuits.** `test/passport-simulator.mjs` loads the *compiled*
contract and runs it through `@midnight-ntwrk/compact-runtime` at the pinned matching version
(`0.21.0`). An assertion that fires in these tests is the same assertion that would reject the
transaction on chain.

**4. The tests would catch a regression.** Passing tests prove only that the tests agree with the
code. So every guard in the contract is checked by mutation: it is deleted, the contract is
recompiled, and the suite is run against the compiled circuits to see what notices. A guard that
can be removed with the suite still green is a guard nothing depends on.

**53 of 53 guards are load-bearing** (run on 24 November 2026, against this tree). Reproduce it yourself:

```bash
node scripts/mutate-guards.mjs --list   # the guards, no changes made
node scripts/mutate-guards.mjs          # delete each in turn, report the kills
```

| Guard deleted | Circuit | Tests that fail |
|---|---|---|
| `at least two distinct registrars, or the set can never change` | `(top level)` | 1 |
| `not the registrar for this vehicle, and not authorised to write it` | `writerFor` | 7 |
| `not the registrar for this vehicle` | `actingRegistrar` | 8 |
| `no longer an authorised registrar` | `actingRegistrar` | 1 |
| `not an authorised registrar` | `stewardFor` | 1 |
| `not the registrar for this vehicle` | `stewardFor` | 3 |
| `passport already registered` | `registerPassport` | 2 |
| `not an authorised registrar` | `registerPassport` | 3 |
| `unknown passport` | `authoriseWriter` | 1 |
| `the registrar already writes this vehicle` | `authoriseWriter` | 1 |
| `unknown passport` | `withdrawWriter` | 1 |
| `not a writer for this vehicle` | `withdrawWriter` | 1 |
| `unknown passport` | `grantDisclosure` | 1 |
| `unknown passport` | `revokeDisclosure` | 1 |
| `no grant for this identity on this vehicle` | `revokeDisclosure` | 1 |
| `unknown passport` | `initialiseField` | 1 |
| `field already initialised` | `initialiseField` | 2 |
| `unknown passport` | `recordField` | 1 |
| `field not initialised` | `recordField` | 1 |
| `previous value does not open the stored commitment` | `recordField` | 5 |
| `value decreased` | `recordField` | 10 |
| `value increased` | `recordField` | 3 |
| `value changed` | `recordField` | 3 |
| `unknown passport` | `proveFieldAtMost` | 1 |
| `field not initialised` | `proveFieldAtMost` | 1 |
| `value does not open the stored commitment` | `proveFieldAtMost` | 1 |
| `value above the claimed bound` | `proveFieldAtMost` | 5 |
| `unknown passport` | `proveFieldAtLeast` | 1 |
| `field not initialised` | `proveFieldAtLeast` | 1 |
| `value does not open the stored commitment` | `proveFieldAtLeast` | 1 |
| `value below the claimed bound` | `proveFieldAtLeast` | 3 |
| `unknown passport` | `proveFieldAtMostField` | 1 |
| `a field compared with itself proves nothing` | `proveFieldAtMostField` | 1 |
| `first field not initialised` | `proveFieldAtMostField` | 1 |
| `second field not initialised` | `proveFieldAtMostField` | 1 |
| `first value does not open the stored commitment` | `proveFieldAtMostField` | 1 |
| `second value does not open the stored commitment` | `proveFieldAtMostField` | 1 |
| `the two values are further apart than the claimed slack` | `proveFieldAtMostField` | 3 |
| `unknown passport` | `registrarOf` | 1 |
| `unknown passport` | `commitmentOf` | 1 |
| `field not initialised` | `commitmentOf` | 1 |
| `not an authorised registrar` | `approveRegistrarChange` | 1 |
| `already a registrar` | `approveRegistrarChange` | 1 |
| `not a registrar` | `approveRegistrarChange` | 1 |
| `removing it would leave fewer than two registrars` | `approveRegistrarChange` | 1 |
| `not an authorised registrar` | `approvePassportChange` | 1 |
| `unknown passport` | `approvePassportChange` | 1 |
| `the new registrar is not a registrar` | `approvePassportChange` | 1 |
| `the passport already has this root and registrar` | `approvePassportChange` | 1 |
| `not an authorised registrar` | `withdrawApproval` | 1 |
| `no approval of this proposal by this registrar` | `withdrawApproval` | 1 |
| `this proposal was already carried out` | `withdrawApproval` | 1 |
| `already approved by this registrar` | `castBallot` | 1 |

The harness restores the tree afterwards, including the prover keys, so a run leaves the repository
byte-identical to how it found it. It is also the reason two tests exist. Twice now a full sweep has
found a single guard that could be deleted with the whole suite still green: first the floor proof
about an unregistered vehicle, and then, when `proveFieldAtMostField` was added, the same case again
on the new circuit. Both mirror tests were written because the harness asked for them rather than
because anyone remembered to, which is the entire argument for running it.

**5. Read the contract itself.** It is commented for a reader who does not know Compact: [`contracts/vinpassport/src/vinpassport.compact`](contracts/vinpassport/src/vinpassport.compact).

**6. The honest limits are written down, not buried.** [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
§ *The trust gap* states plainly what this does not prove. See [below](#what-this-does-not-prove).

## The contract

[`contracts/vinpassport`](contracts/vinpassport). VINPassport's own Compact contract.

### Public ledger

| Ledger field | Type | Holds |
|---|---|---|
| `passports` | `Map<Bytes<32>, Bytes<32>>` | VIN hash → content root of the canonical record |
| `registrar` | `Map<Bytes<32>, Bytes<32>>` | VIN hash → registering authority, so a claim is attributable |
| `fieldCommitment` | `Map<Bytes<32>, Bytes<32>>` | slot → commitment to that field's current value |
| `fieldRule` | `Map<Bytes<32>, Rule>` | slot → the integrity rule, written once at creation |
| `claims` | `Map<Bytes<32>, Claim>` | claim key → a proof that was made, and the value version it was made about |
| `relClaims` | `Map` | Claims comparing two of a vehicle's fields, holding both commitments and the public slack, and neither value |

A **`Claim`** records what was proven and never the value that satisfied it: the slot, the VIN hash,
the field key, the bound, the direction, and **the commitment the proof opened**. That last part is
what stops a claim outliving the value it was made about: record a new reading and the old claim
no longer matches the current `fieldCommitment` for that slot, so a verifier can see it is
superseded without being told. See [D19](docs/DECISIONS.md#settled).

A **slot** is `persistentHash(["vinpassport:field:v1", vinHash, fieldKey])`: domain-separated, so a
slot key cannot collide with any other hash the contract stores, and an observer who does not
already know both the vehicle and the field cannot tell which slot holds what.

### Private state

Seven witnesses, none of which ever reach the ledger:

| Witness | Type | Why it is private |
|---|---|---|
| `newValue` | `Uint<64>` | The value being written |
| `previousValue` | `Uint<64>` | The current value, needed to open the stored commitment |
| `previousSalt` | `Bytes<32>` | The opening for that commitment |
| `newSalt` | `Bytes<32>` | A fresh opening, so equal values do not produce equal commitments |
| `otherValue` | `Uint<64>` | A second field's value, for the claim that compares two fields |
| `otherSalt` | `Bytes<32>` | The opening for that second field's commitment |
| `registrarSecret` | `Bytes<32>` | The secret a registrar's public identity is derived from, in-circuit |

### Circuits

| Circuit | Public arguments | Proves |
|---|---|---|
| `registerPassport` | VIN hash, content root, registrar id | This vehicle is registered once, by a named registrar |
| `initialiseField` | VIN hash, field key, rule | A field exists under a rule fixed for good, without publishing its value; only the vehicle's registrar may create it ([D38](docs/DECISIONS.md#settled)) |
| `recordField` | VIN hash, field key | The caller **knows the current value**, and the change **respects the field's rule** |
| `proveFieldAtMost` | VIN hash, field key, bound | The hidden value is **at or below a public bound** |
| `proveFieldAtLeast` | VIN hash, field key, bound | The hidden value is **at or above a public bound** |
| `proveFieldAtMostField` | VIN hash, two field keys, slack | One hidden field is **at most another hidden field plus a public slack**, publishing only the slack |

The other fourteen proving circuits (writers, grants, reads and governance) are listed under
[Evaluating this repository](#evaluating-this-repository), step 1.

All three proof circuits **record the claim** on success. A circuit that only asserted would leave a
verifier nothing to read: the transaction succeeding *is* the proof, but nothing would index it by
vehicle, so a scan-to-verdict page would have no state to query. A failed proof aborts before the
write, so the claims ledger only ever holds claims that held.

The rule lives on the ledger rather than in the call, so a caller cannot pick the flattering rule at
the moment they need it. Recreating a field to change its rule is refused.

Threshold proofs carry the claims a buyer actually asks for: *"never written off"* is
`proveFieldAtMost(writeOffCategory, 0)`, *"never had a reported accident"* is
`proveFieldAtMost(accidentCount, 0)`, and *"one owner from new"* is
`proveFieldAtMost(ownerCount, 1)`. `proveFieldAtLeast` is the mirror, for a floor rather than a
ceiling.

## How privacy is achieved

`recordField` is the interesting one, so it is worth stating what it actually does.

The ledger holds `persistentCommit(value, salt)`, never the value. To write a new one the caller
must, **inside the circuit**:

1. supply the current value and its salt as witnesses;
2. recompute the commitment and prove it equals what the ledger already stores, which is only
   possible if they genuinely know the current value;
3. read the field's rule **from the ledger** and prove the new value respects it;
4. replace the commitment with one over the new value and a fresh salt.

Both values are witnesses throughout. The chain records **that an integrity check passed**, without
recording **what passed it**. `proveFieldAtMost` and `proveFieldAtLeast` do the same against a
public bound, so a dealer can answer *"never written off?"* or *"under 150,000 km?"* with a proof
rather than a promise.

A recorded claim **names the field it is about**, which the slot hash alone would not reveal. That
is deliberate: a verdict a verifier cannot read is not a verdict, and the VIN hash is already public
because `passports` is keyed by it. Fields nobody has claimed about stay unnamed, and the value
itself is never written: two adjacent tests pin both halves rather than leaving it to this
paragraph.

### What a published claim gives away

The value is never *written* to the ledger. That is not the same as the value being unknowable, and
the difference is worth stating plainly rather than being discovered by whoever checks.

**A bound of zero is a full disclosure.** `proveFieldAtMost(writeOffCategory, 0)` publishes the
bound, and the field is a `Uint<64>`, so `value <= 0` and `value >= 0` together fix the value at
exactly 0. "Never written off" and "no reported accidents" are claims of this shape. They are
meant to be: the honest reading is that the holder chose to reveal that fact, not that the fact
stayed hidden. The contract test group says the same thing in the one place it matters, that *"0 is
both the bound and the value here, so it cannot be used to separate them"*.

**Claims accumulate, and they are permanent.** Each claim writes its bound under a key that
includes that bound, so a second claim with a different bound does not replace the first, it joins
it. A field with `atLeast 80000` and `atMost 100000` against it has its value pinned to a 20,000
wide window by two readable facts. Nothing in the contract limits how many claims a slot may carry,
so a holder who answers enough differently-phrased questions narrows their own value towards a
point. A verifier only ever needs one claim; issuing a new bound for each asker is what costs
privacy.

**Two rules interact with this.** For a `neverChanges` field the commitment never rotates, so the
window only ever narrows and nothing resets it. For a `neverFalls` field an old `atLeast X` claim
still implies the *current* value is at least X, because the rule says so, even after an update has
moved the commitment and made that claim formally stale.

None of this is a defect in the circuits, which disclose exactly what they are asked to. It is the
cost of recording a verdict instead of re-proving it on demand ([D19](docs/DECISIONS.md#settled)),
and the mitigation is operational: reuse a standard bound rather than minting a bespoke one per
enquiry.

This is tested rather than claimed. `test/passport.test.mjs` includes a group named
*what the public ledger never learns*, which walks every value on the ledger after a full service
history and asserts no reading and no salt appears among them, plus a test that the search **would**
find a value that is there, so the privacy assertions cannot pass vacuously.

The suite also covers the attacks worth naming:

- a rollback by one kilometre, not just an obvious one;
- a caller who knows the reading but not the salt, and vice versa;
- a rollback dressed up with a matching false opening;
- a threshold proof that tries to claim a flattering value it cannot open to.

### What this does not prove

It proves a reading is **the one that was committed**, and that it satisfies a bound. It does not
prove the reading matches physical reality. A producer who commits a false value produces a
cryptographically valid proof of a false fact.

It is the first question a serious reader asks, so this section says where the Wave 2 contract
leaves it rather than deferring the whole thing. Three properties narrow the gap to the **first**
write of a field, and all three are in the deployed circuits:

1. **The write is attributable.** `registerPassport` derives the caller's identity in-circuit from
   a witness secret, never from `ownPublicKey()`, and refuses any identity outside
   `allowedRegistrars`, a set given in the constructor (at least two distinct registrars) that
   changes only when a majority of the current registrars approve ([D32](docs/DECISIONS.md#settled), [D38](docs/DECISIONS.md#settled)).
   Only the vehicle's registrar may create a field with `initialiseField`, which fixes its rule;
   `recordField` also accepts the writers it has authorised by name, and each field records which
   identity last wrote it ([D25](docs/DECISIONS.md#settled), [D38](docs/DECISIONS.md#settled)). Who wrote what is on the ledger and stays there.
2. **The rule precedes the value.** A field's integrity rule is written when the field is created
   and cannot be rewritten, so a flattering rule cannot be chosen later ([D18](docs/DECISIONS.md#settled)).
3. **The correction is refused.** Under `neverFalls` a later, lower value fails in-circuit. The
   rollback is not a policy we decline to apply; it is a transaction that does not complete.

What is left is real. Tying one of those on-chain identities to a legal person is an off-chain
admission step, not a cryptographic one, and the first value for a vehicle that joins mid-life is
only as good as the party that entered it. That is why the first customer is the manufacturer:
Euro 7 obliges them from 29 November 2026, and a passport opened on the production line has no
earlier history to misstate. A reading signed at the sensor is Phase 2 and **no date is claimed
for it**. The limit is stated in full in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Built during Wave 1

Wave 1 ran 27 August - 16 September 2026. Everything below was written inside that window: this
repository begins with no contract at all.

| What was built | Where to look |
|---|---|
| **The contract** - five exported circuits at Wave 1's close, field-generic, with each field's integrity rule fixed on the ledger at creation so a caller cannot pick a flattering one | [`vinpassport.compact`](contracts/vinpassport/src/vinpassport.compact), [D18](docs/DECISIONS.md#settled) |
| **Deployed to Midnight preprod**, 28 August, built and signed locally | [`deploy/preprod-superseded-1791890717873.json`](deploy/preprod-superseded-1791890717873.json) |
| **671 tests today** - 184 contract, 463 application, 24 SDK assumption assertions; all fifty-three guards mutation-checked | [`test/`](test/), and [Evaluating this repository](#evaluating-this-repository) |
| **Three surfaces** - verification, intake console, proof explorer - all running the compiled circuits, not a mock | [passport.vin](https://passport.vin/) |
| **On-chain runs from the browser, self-funded**, after a hosted sponsor turned out to be a single point of failure in a demo a judge runs unattended | [D24](docs/DECISIONS.md#settled) |
| **The regulatory basis read from the Official Journal** rather than secondary analysis - which caught two wrong article citations that had survived months of work | [REGULATION.md](docs/REGULATION.md) |
| **A decision log with six reversals** of our own earlier calls, kept so they are not reinstated by accident | [DECISIONS.md](docs/DECISIONS.md) |

**The hardest bug did not throw.** A single call was proven with witnesses as they stood, and an
unarmed holder reads as value zero with a zero salt - so it proved, landed on the public chain, and
wrote a commitment nobody can ever open. The engine now arms the first call itself and the holder
refuses to be read until armed, so a missed arming is a loud build error instead of a quiet zero.

## Built during Wave 2

Wave 2 runs 29 September - 19 October 2026. Wave 1 closed with five circuits, five wired fields and
141 tests. What follows was built inside Wave 2's window, and the numbers either side are from the
tree at each wave's close, not from memory.

| | Wave 1 close | Wave 2 close |
|---|---:|---:|
| Exported circuits | 5 | **11**, eight of them proved |
| Integrity rules | 2 | **3** |
| Fields carrying an integrity rule | 5 | **68** |
| Of those, ever written on chain | 5 | **8** |
| Contract tests | 67 | **129** |
| Application tests | 50 | **209** |
| SDK assumption assertions | 24 | 24 |
| Guards checked by mutation | the two integrity rules | **32 of 32** |

| What changed | Why it matters | Where to look |
|---|---|---|
| **The registrar is derived in-circuit** from a witness secret, and checked against an allowlist pinned at deployment. `registrarIdOf` is a new circuit | Wave 1 took the caller's word for who was writing. A contract that cannot tell one writer from another cannot refuse the wrong one | `registrarIdOf`, `registerPassport` |
| **Every field commitment is bound to the content root** it was taken from | A commitment that floats free of its document can be replayed against a different document. Binding it means a revised document moves every slot with it | [`vinpassport.compact`](contracts/vinpassport/src/vinpassport.compact) |
| **A third integrity rule, `neverChanges`**, and the panel widened from 5 fields to 17 | The lifecycle fields accumulate, so `neverFalls` fits them. The regulatory declarations do not move inside one document version, and filing them under `neverFalls` would have let a recycled-content figure drift upward - the direction that flatters | [`scenario.mjs`](scripts/lib/scenario.mjs), [FIELDS.md](docs/FIELDS.md) |
| **Every guard mutation-checked, 32 of 32**, with the kill table published and the harness in the repo | "Tests pass" says nothing about whether a guard is load-bearing. Deleting it and watching what dies does | `node scripts/mutate-guards.mjs` |
| **A panel that states what the chain does *not* hold** | A verifier who misreads silence as a denial is the failure this project exists to prevent, so the page names the absences instead of leaving them to inference | [passport.vin/verify](https://passport.vin/verify/) |
| **Moved to the Blockfrost indexer** after the preprod indexer was decommissioned mid-wave and began answering HTTP 410 | A submission a judge cannot run is not a submission | [`scripts/lib/endpoints.mjs`](scripts/lib/endpoints.mjs) |

**Deployed on 2026-10-16**, in block 2999411, with the fee paid out of our own dust
([D24](docs/DECISIONS.md#settled)). The deploy before it, on 13 October, was sponsored by
ODATANO, and for most of Wave 1 this paragraph said the opposite, because the sponsor refused
the bytes with what read
like a transaction-format mismatch: it named both serialization forms it had tried and failed to
deserialize. It was not a format problem. The sponsor was decoding 12,257 bytes where we had built
12,269, because the base64 had been handed over as a literal argument and sixteen characters had
dropped out of a run of near-identical sixteen-character groups. The bytes on disk were correct the
whole time. Transactions now travel to the sponsor as a file path, and both ends print the
character count, the byte count and a sha256 of the decoded bytes, so the next transit loss is one
line of comparison rather than two days of reading tag names.

## Where this actually stands

| Component | Status |
|---|---|
| Compact contract: 36 circuits, 26 exported, 20 of them proving, 6 pure helpers | **Done.** Compiles clean, artifacts committed and reproducible from source. The six read circuits were added on 8 Nov 2026 without changing any existing verifier key ([D33](docs/DECISIONS.md#settled)) |
| Events | **Done, on Preview since 9 Nov 2026** ([D29](docs/DECISIONS.md#settled)). Every write emits one event naming the vehicle and the kind of change, and the public indexer serves them; the readback checks every call announced itself once, in its own transaction, and that no event names anything but a record. Measured first: a six-field event made each write about four minutes to prove, the adopted one adds a few seconds |
| Registrar governance | **Done, exercised on Preview 9 Nov 2026** ([D32](docs/DECISIONS.md#settled)). Since [D38](docs/DECISIONS.md#settled), a majority of the current registrars adds or removes one, each approval in its own transaction (on Preview, under the 9 November build, two approvals did it: A and B removed D in blocks 29162 and 29247 with `scripts/govern.mjs`, which dry runs each approval against the chain first). A removed registrar keeps its name on what it registered and loses the power to act for it; any current registrar can end its writers and grants, and `approvePassportChange` hands its vehicles to a successor once a majority approves. Who must agree to such a hand-over is still open ([Q9](docs/DECISIONS.md#open)) |
| ECDSA registrar keys | **Measured, deferred** ([D30](docs/DECISIONS.md#settled)). In-circuit secp256k1 verification works but proves about seven times slower than today's check (167 s against 24 s); revisited when a manufacturer needs HSM-held keys |
| Contract test suite | **Done.** 184 tests; every guard mutation-checked, 53 of 53 |
| Continuous integration | **Done, 9 Nov 2026.** Every push runs the three suites, the generated-file checks and the disclosure rule over the lines it adds ([`ci.yml`](.github/workflows/ci.yml)). When the contracts change, and weekly, a job downloads `compactc` 0.36.0 from its release, checks it against a recorded sha256, recompiles both contracts and fails on any changed committed byte, verifier keys included ([`compile.yml`](.github/workflows/compile.yml)): key generation is deterministic, so the keys whose hashes `deploy/preprod.json` pins are reproduced from this source, and `deploy/preview.json`'s from the tag `preview-2026-11-09`. A weekly job reports what moved upstream and fails when an issue a workaround depends on closes ([`upstream.yml`](.github/workflows/upstream.yml)). How an upgrade goes end to end: [docs/UPGRADE-RUNBOOK.md](docs/UPGRADE-RUNBOOK.md) |
| SDK assumption guard | **Done.** 24 assertions against `@odatano/dpp-sdk` 0.2.0 |
| Proving cost, the three circuits a verifier waits on | **Re-measured 14 Oct 2026 against the build deployed that day**, wasm in-process, no proof server, 32 cores, n=3 each. Build, prove and sign: `registerPassport` **17.5s** (5,229 B), `proveFieldAtMost` **27.6s** (5,567 B), `proveFieldAtLeast` **27.0s** (5,568 B). Within noise of the 13 October build (16.6s, 29.4s, 27.1s), so **the writer circuits and the two ledger collections they added cost these three nothing measurable**, which is the question re-measuring was there to answer. Registration is 3.7x Wave 1's 4.77s, the cost of the registrar identity derived in-circuit and the field commitments bound to the content root. **`initialiseField` was measured for the first time on 16 Oct and is the most expensive circuit here: 37.4s median (min 35.8 / max 53.2, n=5, 5,516 B).** It had never been timed because the three above are the ones a verifier's experience depends on, and it is the one an issuer runs most: a vehicle carrying the full 68-field registry is one registration and 68 of these, about **42.6 minutes of proving**. Batching does not reduce that, because batching removes block confirmations and not proofs. That number, rather than any wallet count, is the real ceiling on how many vehicles a day one writer can issue, and it is why [FIELDS.md](docs/FIELDS.md)'s whole-registry rule has never once been satisfied by a real vehicle. **These are the times to ISSUE a claim, paid once by whoever writes it.** A verifier reads the verdict off the ledger and waits on a query, never on a proof, which is why a proven claim is recorded rather than re-proven on demand ([D19](docs/DECISIONS.md#settled)). DUST cost per anchor and per proof was **measured on 14 Oct 2026** against the deployed contract with real proofs, and is published in [BUILD-SCOPE](docs/BUILD-SCOPE.md); latency is not cost |
| Provable-field registry, 32 slots | **Settled** ([FIELDS.md](docs/FIELDS.md)). 26 in use, reserve 17 to 21, and 31. Slots 0 to 16 are wired end to end and provable; the rest are salted into the content root but carry no rule yet |
| Deployment to Midnight mainnet | **Done, 29 Nov 2026. Live at block 3665917**, with keys made for mainnet alone, exercised by a full run on a demo vehicle in blocks 3665963 to 3666346 and read back 13 of 13, every fee paid by ODATANO's NIGHTGATE sponsor; maintenance held by our 2-of-3 committee. The procedure was rehearsed on preprod the day before from a clean clone. Record at [`deploy/mainnet.json`](deploy/mainnet.json). Demo vehicles only until counsel has advised on real VINs |
| Deployment to Midnight preprod | **Done. The same build (27 Nov 2026), block 3602844**, exercised by a full run in blocks 3602910 to 3603212 and read back 13 of 13, every fee paid by a NIGHTGATE sponsor. ODATANO deployed the same build there on 24 and 25 Nov. Before it, the ledger 8 contract with disclosure grants (1 Nov 2026, block 3228852) was exercised in blocks 3229920 to 3230032 and read back from the public indexer by [`scripts/chain-readback.mjs`](scripts/chain-readback.mjs); its fee came out of our own dust ([D24](docs/DECISIONS.md#settled)). The Wave 2 contract of 16 Oct 2026 is archived as superseded. Address and the indexer-resolvable tx hash committed at [`deploy/preprod.json`](deploy/preprod.json), with a `buildId` fingerprinting the artefacts that address holds, so a working tree ahead of the chain is caught before a fee is spent. Earlier addresses kept alongside it as `preprod-superseded-*.json` |
| Ledger 9 port | **Done and rehearsed on Preview, 8 Nov 2026** ([D27](docs/DECISIONS.md#settled)). Compact 0.36.0, Midnight.js 5, Wallet SDK 2; the new build reproduces every hash and commitment of the ledger 8 build (golden vectors, 13 of 13). Deployed at block 17102, a full guided run of 14 single-call transactions in blocks 17890 to 18038, read back 9 of 9 against its receipt, sample bundles in [`site/disclose/preview/`](site/disclose/preview/). Proving in this process with `@midnightntwrk/zkir-v3`, no proof server; in a probe, `registerPassport` proved in 14.8 s and `proveFieldAtMost` in 30.9 s, and a full call from proving to its block took 48 to 101 s |
| DUST fees on ledger 9 | **Measured on Preview, 8 Nov 2026**, as paid on chain. Deploy **13.63 DUST** (it carries all ten verifier keys). `registerPassport` **0.590**; every other call **0.307 to 0.311**, except one `initialiseField` at 0.083; the whole 14-call run **4.38 DUST**. **With events, 9 Nov 2026:** deploy **20.70 DUST** in two steps ([D34](docs/DECISIONS.md#settled)); in a run where the fee price held steady, `registerPassport` **0.603** and every other call **0.319 to 0.321**, about 2 to 4% more, which a price move alone could also explain; in the complete run the price moved, 0.33 to 0.94 a call, **6.13 DUST** for 14. A fee is cost times the price of the moment, so per-call cost is read across runs with care. The wallet's estimate before submitting is conservative: 0.73 for `registerPassport`, including the fee payment, against 0.59 paid. with 5,000 tNIGHT registered, the wallet projects about 61 DUST of generation an hour |
| Maintenance authority | **A 2-of-3 committee on mainnet, preprod and Preview** ([D28](docs/DECISIONS.md#settled)): handed over from the deploy key by a `ReplaceAuthority` update, two Schnorr keys and one ECDSA key, read back from the indexer; done for both Preview contracts, the current one in block 29549. **Exercised** on the previous contract: a proposal signed by two members (one Schnorr, one ECDSA) inserted six verifier keys into the live contract, counter 1 to 2, block 19822, 5.49 DUST, and a call to one of the new circuits was accepted. On mainnet the three keys sit on three separate stores, to be moved to separate holders ([Q8](docs/DECISIONS.md#open)) |
| Frontend: verification, intake console, proof explorer | **Done.** Three surfaces against the compiled circuits (`npm run app`), live for anyone at [passport.vin](https://passport.vin/) |
| Live chain runs from the browser | **Built, not currently hosted.** `/demo/` and the intake console write real transactions to the deployed contract, their fees paid by a NIGHTGATE sponsor with our own wallet standing by ([D37](docs/DECISIONS.md#settled)), capped per UTC day; on this tree the preprod contract, under `npm run app:chain`. Hashes link to the network's explorer where one follows the chain (the [preprod explorer](https://preprod.midnightexplorer.com) does; Preview has none yet, so the keyless indexer query stands in). The host that served them was cancelled on 10 Oct 2026, so the hosted page says no run can start and shows the recorded mainnet run of 29 Nov 2026 instead, with the preprod and Preview runs one click away |
| A visitor's own wallet | **Retired, 10 Nov 2026** ([D36](docs/DECISIONS.md#settled)). Built on 9 Nov and removed the next day, because VINPassport asks no one for a wallet. `/wallet/` forwards to Developers; what it found is kept at [R8](docs/DECISIONS.md#reversed) |
| CAP service layer | **Not in this submission, and not in Wave 2.** See [D20](docs/DECISIONS.md#settled) |
| Tiered disclosure | **Done, Wave 3.** Not by redaction in a service, which was reversed before it was built ([R7](docs/DECISIONS.md#reversed)), but as bundles the holder hands over and the reader checks against the ledger ([D26](docs/DECISIONS.md#settled)). **Try it: [passport.vin/disclose](https://passport.vin/disclose/)**, one demo vehicle and three audiences checked in the browser against the demo ledger, and a buyer's and a dealer's bundle from our preprod run of 27 Nov 2026 checked against contract state read from the public indexer |

## Repository map

```
contracts/vinpassport/
  src/vinpassport.compact     the contract: start here
contracts/listing/src/listing.compact  composability demo: asks VINPassport across contracts
  src/managed/                       compiled output, committed on purpose (verifier keys included)
docs/                                design, decisions, regulatory basis, the upgrade runbook
deploy/                              public deploy records and the committee's verifying keys
scripts/
  deploy.mjs, run.mjs, dust.mjs      ledger 9: deploy, guided run, DUST (dry run unless --submit)
  maintenance.mjs                    the maintenance authority: status, handover, propose/sign/submit
  ask.mjs                            ask the contract a read circuit, locally or on chain
  govern.mjs                         one registrar's approval of a registrar-set change (D32)
  listing.mjs                        deploy the listing demo and list a vehicle through it
  chain-readback.mjs                 read a deployed contract back, events included, and check a receipt against it
  check-upstream.mjs                 what moved upstream: versions, compiler release, known issues
  mutate-guards.mjs                  deletes each guard in turn, reports the kills
  lib/scenario.mjs                   the 32-slot panel and its integrity rules
  lib/wallet9.mjs, contract9.mjs     the deploy wallet, providers and artifact checks
  lib/runner9.mjs                    one call per transaction, witnesses armed per call
  lib/maintenance9.mjs               committee proposals: build, sign, check, submit
  lib/deploy-fit.mjs                 fits a deploy to the live block limits; steps when it does not fit
  lib/known-issues.mjs               every upstream issue a workaround depends on, and when it goes
.github/workflows/                   CI on every push; a reproducible-build check; a weekly upstream check
test/
  passport-simulator.mjs             harness: compiled circuits + a local ledger
  passport.test.mjs, listing.test.mjs 184 contract tests
  app/                               463 tests on the paths around the circuits
  fixtures/golden-vectors.json       what the ledger 8 build computed, checked against this one
  sdk-assumptions.mjs                24 assertions pinning @odatano/dpp-sdk behaviour
```

## Built on

| | |
|---|---|
| [Midnight Network](https://midnight.network) | Zero-knowledge blockchain; ledger 9, Compact 0.36.0 (the ledger 8 build, Compact 0.31.1, is at the tag `ledger8-preprod`) |
| [Midnight.js](https://github.com/midnightntwrk/midnight-js) 5 and Wallet SDK 2 | Ledger 9 transaction building, balancing and submission; `@midnightntwrk/zkir-v3` for in-process proving |
| [`@odatano/dpp-sdk`](https://github.com/ODATANO) | Salted-Merkle field panel: key derivation, value scaling, tree construction |
| [`@odatano/nightgate-tx`](https://github.com/ODATANO/NIGHTGATE) 0.26.0 | Ledger 9: every contract call of a run built, proven and signed locally and handed to a NIGHTGATE fee sponsor ([D37](docs/DECISIONS.md#settled)); ledger 8 at the tag |

**Where the line falls.** VINPassport's Compact contract is its own work: twenty-six exported circuits,
its own ledger, its own integrity rules. It is not a fork, and it does not extend NIGHTGATE's
`attestation-vault`. The 32-slot field panel is ours too: the slot layout is a vehicle-domain
design, built on `@odatano/dpp-sdk` for key derivation, value scaling and Merkle construction.

VINPassport builds on ODATANO in three ways. The field panel uses `@odatano/dpp-sdk` for key
derivation, value scaling and Merkle construction, on every run. `@odatano/nightgate-tx` builds,
proves and signs every contract call of a run locally against our own key, on ledger 9 since
its 0.25.0, at 0.26.0 now ([D37](docs/DECISIONS.md#settled)). The steps of a deploy too large
for one block and the committee's maintenance updates are built here and handed to the sponsor
the same way; only a deploy that fits one block, and `scripts/ask.mjs`, are always self-paid.
And ODATANO's hosted NIGHTGATE **sponsored the contract deployment** on 28 August 2026 under a
metered grant.

**Fees are sponsored again, with our own wallet standing by.** Since [D37](docs/DECISIONS.md#settled)
a run hands each call to a NIGHTGATE sponsor configured for the network, and our own wallet pays a
call the sponsor did not take. Without a sponsor configured, the demo pays its own DUST as under
[D24](docs/DECISIONS.md#settled) and submits to the public node itself. That was the fallback [D20](docs/DECISIONS.md#settled)
anticipated after a sponsor outage on 25 August, and it cost one function precisely because every
transaction was *already* built, proven and signed on our side. **NIGHTGATE never saw a witness when
it paid, and there is no witness to see now.**

VINPassport does not use NIGHTGATE's CAP service, its OData layer, its `attestation-vault` contract,
or its disclosure grants. Phase 1 needed grants, and they were built into our own contract
(`grantDisclosure`, [D26](docs/DECISIONS.md#settled)) rather than taken from NIGHTGATE. See
[D20](docs/DECISIONS.md#settled).

Thanks to **[ODATANO](https://github.com/ODATANO)** for the SDK, for the deployment grants on preprod and mainnet, for
review, and for the [reference integration](https://github.com/maxalexweber1/VINPassport-NIGHTGATE-DEMO)
that implements this panel end-to-end on Midnight preprod.

## Documentation

| Document | What it covers |
|---|---|
| [Explainer video](https://passport.vin/how-it-works/#explained) | Watch it first: the shortest route to what this does, embedded on How it works |
| [DEMO.md](docs/DEMO.md) | The ninety-second walkthrough: the script behind the video, and a guided run you can do yourself |
| [deck/](deck/index.html) | The Wave 3 slide deck: [present it live](https://passport.vin/deck/), arrow keys to advance, Ctrl+P for the PDF |
| [REGULATION.md](docs/REGULATION.md) | Primary legal sources, with direct EUR-Lex links |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | System design, the trust model, and its honest limits |
| [BUILD-SCOPE.md](docs/BUILD-SCOPE.md) | Structure, stack, sponsoring and billing models |
| [DECISIONS.md](docs/DECISIONS.md) | Settled decisions and the reasoning behind them |
| [FIELDS.md](docs/FIELDS.md) | The 32-slot provable-field registry and its capacity limits |
| [ROADMAP.md](docs/ROADMAP.md) | Phased delivery plan |
| [contracts/README.md](contracts/README.md) | Building the contract, and the private-state model |

**New here?** Start with [REGULATION.md](docs/REGULATION.md): the regulation is *why* this project
exists, and the full text is one click away.

## Licence

Apache-2.0, matching the ODATANO stack. See [LICENSE](LICENSE).

---

<div align="center">
  Rebuilt August 2026 · <a href="https://midnight.network">Midnight Network</a> · <a href="https://github.com/ODATANO">ODATANO</a>
</div>
