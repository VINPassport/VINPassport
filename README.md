<div align="center">
  <img src="site/assets/vinpassport-header.png" alt="VINPassport" width="750"/>
  <p><strong>A Digital Circularity Vehicle Passport built on Midnight's zero-knowledge blockchain.</strong></p>
  <p>Prove what a vehicle is. Reveal only what the asker is entitled to see.</p>
  <p><em>Euro 7 binds new M1 and N1 types on <strong>29 November 2026</strong>. The circularity passport follows in 2032.</em></p>
  <p>
    <a href="https://passport.vin/"><b>Website (Live Demo)</b></a> ·
    <a href="https://passport.vin/how-it-works/#explained"><b>Explainer video</b></a>
  </p>
  <p>
    <a href="https://github.com/VINPassport/VINPassport/actions/workflows/ci.yml"><img src="https://github.com/VINPassport/VINPassport/actions/workflows/ci.yml/badge.svg" alt="CI"/></a>
    <a href="https://github.com/VINPassport/VINPassport/actions/workflows/compile.yml"><img src="https://github.com/VINPassport/VINPassport/actions/workflows/compile.yml/badge.svg" alt="Reproducible build"/></a>
    <a href="https://github.com/VINPassport/VINPassport/actions/workflows/pages.yml"><img src="https://github.com/VINPassport/VINPassport/actions/workflows/pages.yml/badge.svg" alt="Site deploy"/></a>
  </p>
</div>

---

## At a glance

| | |
|---|---|
| **Status** | Pre-alpha, under active development. [Where this actually stands](#where-this-actually-stands) says exactly what does and does not exist today |
| **Live on Midnight mainnet** | Contract `4055bcab68f44f60635c78125262a7deb0bc5bc3a4d52182ff31f4d71bf21789`, deployed 29 November 2026 in blocks 3665917 and 3665924, exercised by a full run on a demo vehicle and read back **13 of 13** ([`deploy/mainnet.json`](deploy/mainnet.json)) |
| **Demo vehicles only** | real VINs wait for legal advice: a keyed vehicle identifier on a public chain is still personal data under EU guidance |
| **Every deployment** | mainnet, preprod and Preview, with blocks, fees and keys: [DEPLOYMENTS.md](docs/DEPLOYMENTS.md) |
| **Check it yourself** | the build, the tests and the live contract, step by step: [VERIFY.md](docs/VERIFY.md) |

## Contents

- [The problem](#the-problem) · [What VINPassport does](#what-vinpassport-does) · [How it works](#how-it-works)
- [Where this actually stands](#where-this-actually-stands) · [Quick start](#quick-start)
- [Repository map](#repository-map) · [Built on](#built-on) · [Documentation](#documentation)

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
That is [tested directly](docs/CONTRACT.md#how-privacy-is-achieved), not asserted.

### Nobody touches a wallet

A buyer scans a QR code and sees a verdict, *never written off · no reported accidents · one
keeper*, with no app, no account, and no login. A dealer signs in with an email and a password. Neither ever holds a key, a
token, or any cryptocurrency.

Every transaction fee is paid by VINPassport, never by the customer. Every customer payment is
ordinary fiat: card, direct debit or invoice. The blockchain is an implementation detail, and it is
meant to stay one: no page on the site asks for a wallet, and a test holds every page to that
([D36](docs/DECISIONS.md#settled)). See [BUILD-SCOPE.md](docs/BUILD-SCOPE.md).

## How it works

The contract, its public ledger and private state, how privacy is achieved, what a published
claim gives away and what this does not prove: [CONTRACT.md](docs/CONTRACT.md).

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
| Proving cost, the three circuits a verifier waits on | **Re-measured 14 Oct 2026 against the build deployed that day**, wasm in-process, no proof server, 32 cores, n=3 each. Build, prove and sign: `registerPassport` **17.5s** (5,229 B), `proveFieldAtMost` **27.6s** (5,567 B), `proveFieldAtLeast` **27.0s** (5,568 B). Within noise of the 13 October build (16.6s, 29.4s, 27.1s), so **the writer circuits and the two ledger collections they added cost these three nothing measurable**, which is the question re-measuring was there to answer. Registration is 3.7x the August 2026 build's 4.77s, the cost of the registrar identity derived in-circuit and the field commitments bound to the content root. **`initialiseField` was measured for the first time on 16 Oct and is the most expensive circuit here: 37.4s median (min 35.8 / max 53.2, n=5, 5,516 B).** It had never been timed because the three above are the ones a verifier's experience depends on, and it is the one an issuer runs most: a vehicle carrying the full 68-field registry is one registration and 68 of these, about **42.6 minutes of proving**. Batching does not reduce that, because batching removes block confirmations and not proofs. That number, rather than any wallet count, is the real ceiling on how many vehicles a day one writer can issue, and it is why [FIELDS.md](docs/FIELDS.md)'s whole-registry rule has never once been satisfied by a real vehicle. **These are the times to ISSUE a claim, paid once by whoever writes it.** A verifier reads the verdict off the ledger and waits on a query, never on a proof, which is why a proven claim is recorded rather than re-proven on demand ([D19](docs/DECISIONS.md#settled)). DUST cost per anchor and per proof was **measured on 14 Oct 2026** against the deployed contract with real proofs, and is published in [BUILD-SCOPE](docs/BUILD-SCOPE.md); latency is not cost |
| Provable-field registry, 32 slots | **Settled** ([FIELDS.md](docs/FIELDS.md)). 26 in use, reserve 17 to 21, and 31. Slots 0 to 16 are wired end to end and provable; the rest are salted into the content root but carry no rule yet |
| Deployment to Midnight mainnet | **Done, 29 Nov 2026. Live at block 3665917**, with keys made for mainnet alone, exercised by a full run on a demo vehicle in blocks 3665963 to 3666346 and read back 13 of 13, every fee paid by ODATANO's NIGHTGATE sponsor; maintenance held by our 2-of-3 committee. The procedure was rehearsed on preprod the day before from a clean clone. Record at [`deploy/mainnet.json`](deploy/mainnet.json). Demo vehicles only until counsel has advised on real VINs |
| Deployment to Midnight preprod | **Done. The same build (27 Nov 2026), block 3602844**, exercised by a full run in blocks 3602910 to 3603212 and read back 13 of 13, every fee paid by a NIGHTGATE sponsor. ODATANO deployed the same build there on 24 and 25 Nov. Before it, the ledger 8 contract with disclosure grants (1 Nov 2026, block 3228852) was exercised in blocks 3229920 to 3230032 and read back from the public indexer by [`scripts/chain-readback.mjs`](scripts/chain-readback.mjs); its fee came out of our own dust ([D24](docs/DECISIONS.md#settled)). The contract of 16 Oct 2026 is archived as superseded. Address and the indexer-resolvable tx hash committed at [`deploy/preprod.json`](deploy/preprod.json), with a `buildId` fingerprinting the artefacts that address holds, so a working tree ahead of the chain is caught before a fee is spent. Earlier addresses kept alongside it as `preprod-superseded-*.json` |
| Ledger 9 port | **Done and rehearsed on Preview, 8 Nov 2026** ([D27](docs/DECISIONS.md#settled)). Compact 0.36.0, Midnight.js 5, Wallet SDK 2; the new build reproduces every hash and commitment of the ledger 8 build (golden vectors, 13 of 13). Deployed at block 17102, a full guided run of 14 single-call transactions in blocks 17890 to 18038, read back 9 of 9 against its receipt, sample bundles in [`site/disclose/preview/`](site/disclose/preview/). Proving in this process with `@midnightntwrk/zkir-v3`, no proof server; in a probe, `registerPassport` proved in 14.8 s and `proveFieldAtMost` in 30.9 s, and a full call from proving to its block took 48 to 101 s |
| DUST fees on ledger 9 | **Measured on Preview, 8 Nov 2026**, as paid on chain. Deploy **13.63 DUST** (it carries all ten verifier keys). `registerPassport` **0.590**; every other call **0.307 to 0.311**, except one `initialiseField` at 0.083; the whole 14-call run **4.38 DUST**. **With events, 9 Nov 2026:** deploy **20.70 DUST** in two steps ([D34](docs/DECISIONS.md#settled)); in a run where the fee price held steady, `registerPassport` **0.603** and every other call **0.319 to 0.321**, about 2 to 4% more, which a price move alone could also explain; in the complete run the price moved, 0.33 to 0.94 a call, **6.13 DUST** for 14. A fee is cost times the price of the moment, so per-call cost is read across runs with care. The wallet's estimate before submitting is conservative: 0.73 for `registerPassport`, including the fee payment, against 0.59 paid. with 5,000 tNIGHT registered, the wallet projects about 61 DUST of generation an hour |
| Maintenance authority | **A 2-of-3 committee on mainnet, preprod and Preview** ([D28](docs/DECISIONS.md#settled)): handed over from the deploy key by a `ReplaceAuthority` update, two Schnorr keys and one ECDSA key, read back from the indexer; done for both Preview contracts, the current one in block 29549. **Exercised** on the previous contract: a proposal signed by two members (one Schnorr, one ECDSA) inserted six verifier keys into the live contract, counter 1 to 2, block 19822, 5.49 DUST, and a call to one of the new circuits was accepted. On mainnet the three keys sit on three separate stores, to be moved to separate holders ([Q8](docs/DECISIONS.md#open)) |
| Frontend: verification, intake console, proof explorer | **Done.** Three surfaces against the compiled circuits (`npm run app`), live for anyone at [passport.vin](https://passport.vin/) |
| Live chain runs from the browser | **Built, not currently hosted.** `/demo/` and the intake console write real transactions to the deployed contract, their fees paid by a NIGHTGATE sponsor with our own wallet standing by ([D37](docs/DECISIONS.md#settled)), capped per UTC day; on this tree the preprod contract, under `npm run app:chain`. Hashes link to the network's explorer where one follows the chain (the [preprod explorer](https://preprod.midnightexplorer.com) does; Preview has none yet, so the keyless indexer query stands in). The host that served them was cancelled on 10 Oct 2026, so the hosted page says no run can start and shows the recorded mainnet run of 29 Nov 2026 instead, with the preprod and Preview runs one click away |
| A visitor's own wallet | **Retired, 10 Nov 2026** ([D36](docs/DECISIONS.md#settled)). Built on 9 Nov and removed the next day, because VINPassport asks no one for a wallet. `/wallet/` forwards to Developers; what it found is kept at [R8](docs/DECISIONS.md#reversed) |
| CAP service layer | **Not used.** See [D20](docs/DECISIONS.md#settled) |
| Tiered disclosure | **Done.** Not by redaction in a service, which was reversed before it was built ([R7](docs/DECISIONS.md#reversed)), but as bundles the holder hands over and the reader checks against the ledger ([D26](docs/DECISIONS.md#settled)). **Try it: [passport.vin/disclose](https://passport.vin/disclose/)**, one demo vehicle and three audiences checked in the browser against the demo ledger, and a buyer's and a dealer's bundle from our preprod run of 27 Nov 2026 checked against contract state read from the public indexer |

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

Deploying it and running it on a chain, with every operator command:
[DEPLOYMENTS.md](docs/DEPLOYMENTS.md#running-it-on-the-real-chain).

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

### Recompiling the contract

The compiled output is committed, so the tests and this repository can be checked with no Compact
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
| [VERIFY.md](docs/VERIFY.md) | Check it yourself: the build, the tests and the live contract, step by step |
| [DEPLOYMENTS.md](docs/DEPLOYMENTS.md) | Every deployment, what each run exercised, and the operator commands |
| [CONTRACT.md](docs/CONTRACT.md) | The contract: ledger, private state, circuits, and how privacy is achieved |
| [DEMO.md](docs/DEMO.md) | The ninety-second walkthrough: the script behind the video, and a guided run you can do yourself |
| [deck/](deck/index.html) | The Wave 3 slide deck, kept here and no longer on the website: run `npx serve deck` in a clone and open the address it prints, arrow keys to advance, Ctrl+P for the PDF. The pilot programme deck, for marketplaces, dealers and fleet sellers, sits beside it in [deck/pilot/](deck/pilot/index.html): the same command, then add `/pilot/` to the address |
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
