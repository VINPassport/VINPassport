# Deployments

Where the VINPassport contract runs, the live one first, with every earlier deployment kept on
record. The live one is on Midnight mainnet. To check any of it against the chain, see
[VERIFY.md](VERIFY.md).

## Live on Midnight mainnet (ledger 9)

| | |
|---|---|
| **Contract address** | `4055bcab68f44f60635c78125262a7deb0bc5bc3a4d52182ff31f4d71bf21789` |
| **Deployed** | 29 November 2026, by VINPassport with keys made for mainnet alone and held outside any synced folder, in two steps ([D34](DECISIONS.md#settled)): 11 circuits in block **3665917**, then the other 9 inserted by our custody key in block **3665924** |
| **Deploy transaction** | `3a451b0398e0d0520c0dd135c7d7cc5a8933e547e68e7ddfdf3f106a39e73fd3` |
| **Exercised on chain** | full passport run on a demo vehicle, 14 transactions in blocks 3665963 to 3666346, one claim refused in-circuit and not submitted; read back **13 of 13** against its receipt, including its events |
| **Fees** | every one paid by ODATANO's NIGHTGATE sponsor on mainnet ([D37](DECISIONS.md#settled)): the deploy, the insert, the handover and the 14 calls |
| **Registrars** | our four, A to D, made for mainnet and named in the record |
| **Maintenance authority** | our 2-of-3 committee (two Schnorr keys, one ECDSA), handed over from the custody key (counter 2, [D28](DECISIONS.md#settled)) |
| **Rehearsed first** | the whole procedure ran on preprod on 28 November 2026, from a clean clone with throwaway keys: deploy, handover, the full run, readback |
| **Demo vehicles only** | real VINs wait for legal advice: a keyed vehicle identifier on a public chain is still personal data under EU guidance |
| **This repository** | The build at that address (`buildId` `f4b451e98c848285`, compactc 0.36.0), the same as on preprod; the deploy checked every inserted key on chain against it, and the insert's signed proposal is at [`deploy/maintenance/mainnet/4055bcab68f44f60/`](../deploy/maintenance/mainnet/4055bcab68f44f60/) |
| **Check it yourself** | [`deploy/mainnet.json`](../deploy/mainnet.json); the query under [Check it yourself](VERIFY.md) reads it with a free Blockfrost project id for mainnet |

## The same build on Midnight preprod (27 November 2026)

| | |
|---|---|
| **Contract address** | `ae25d20140b308a1dc2afdabab4295858c398f9cc6fd36a47df9f2d04cf260cc` |
| **Deployed** | 27 November 2026, by VINPassport with its own keys, in two steps, because all 20 verifier keys write more than one block allows ([D34](DECISIONS.md#settled)): 11 circuits in block **3602844**, then the other 9 inserted by our custody key in block **3602851** |
| **Deploy transaction** | `a210edc14a95923310dfb1109e60eb4f9688d2e9c8021ff647877b23a637d7da` |
| **Exercised on chain** | full passport run, 14 transactions in blocks 3602910 to 3603212, one claim refused in-circuit and not submitted; read back **13 of 13** against its receipt, including its events |
| **Fees** | every one paid by a NIGHTGATE fee sponsor ([D37](DECISIONS.md#settled)): the deploy, the insert, the handover and the 14 calls. Our own wallet stood by and paid nothing |
| **Registrars** | our four, A to D: the same identities as on Preview |
| **Maintenance authority** | our 2-of-3 committee (two Schnorr keys, one ECDSA), handed over from the custody key (counter 2, [D28](DECISIONS.md#settled)) |
| **This repository** | The build at that address (`buildId` `f4b451e98c848285`, compactc 0.36.0). Recompiling this tree reproduces all 20 verifier keys byte for byte (checked 27 Nov 2026); the insert's signed proposal is at [`deploy/maintenance/preprod/ae25d20140b308a1/`](../deploy/maintenance/preprod/ae25d20140b308a1/) |
| **Check it yourself** | [`deploy/preprod.json`](../deploy/preprod.json); `node scripts/chain-readback.mjs` reads it back from the indexer, which needs a free Blockfrost project id |

## Our earlier contract on Midnight Preview (9 November 2026)

It runs the build before [D37](DECISIONS.md#settled) and [D38](DECISIONS.md#settled), stays on chain and still answers. The tag
`preview-2026-11-09` holds the source that drives it.

| | |
|---|---|
| **Contract address** | `22723f4a56a61d2c8f87f7327b8b40cba13612a493ea6282ed6607d9788af7cd` |
| **Deployed** | 9 November 2026, in two steps, because all 18 verifier keys write more than one block allows ([D34](DECISIONS.md#settled)): the 11 circuits that write in block **28785** (14.57 DUST), then the 7 read circuits, inserted by the deploy key, in block **28830** (6.13 DUST) |
| **Deploy transaction** | `bc1a94072237ee6173db865f06d6cc9f034c4aedb7792e12616d9bba90eb0b5b` |
| **Exercised on chain** | full passport run, 14 transactions in blocks 29328 to 29516, 6.13 DUST, one claim refused in-circuit and not submitted; read back **13 of 13** against its receipt, including its events |
| **Events** | every write emits one event naming the vehicle (or the registrar proposal) and the kind of change ([D29](DECISIONS.md#settled)). The public indexer serves 30 for this contract; the readback checks that each call announced itself once, in its own transaction, and that no event names anything but a record |
| **Registrar governance** | registrars A and B removed registrar D, each in their own transaction: A's approval in block **29162**, B's, which carried it out, in block **29247** ([D32](DECISIONS.md#settled)). `isRegistrar` now answers `false` for D |
| **Maintenance authority** | a 2-of-3 committee (two Schnorr keys, one ECDSA), handed over from the deploy key in block **29549** ([D28](DECISIONS.md#settled)) |
| **Called by another contract** | A demo listing contract (`59cca7460496386e192313676ca80c1e88a036f563f1a57d2d200a34709fb364`, block 30043) lists a vehicle only if VINPassport holds a current mileage claim for it, asking through a cross-contract call. One transaction, two calls (`list`, then `holdsAtMost` here), block **30071**, 0.42 DUST ([`deploy/listing.preview.json`](../deploy/listing.preview.json); [D33](DECISIONS.md#settled)) |
| **This repository** | The 9 November build (`buildId` `f9859ecfb77e6e74`, compactc 0.36.0, 23 circuits, 18 verifier keys), at the tag `preview-2026-11-09`; the deploy record pins its integrity manifest and verifier-key hashes, and the inserts' signed proposal is at [`deploy/maintenance/preview/22723f4a56a61d2c/`](../deploy/maintenance/preview/22723f4a56a61d2c/) |
| **Check it yourself** | [`deploy/preview.json`](../deploy/preview.json); Preview's indexer is open, so the query under [Check it yourself](VERIFY.md) needs no key |

## The previous Preview contract (8 November 2026)

The build before events and registrar governance, at
`68e25627e92e3e3809be1700d12ac77b32ffd946d2876a1ebe9a6f47bcec48f4` (`buildId` `c3e6e0e8ab4468d6`,
record archived at [`deploy/preview-superseded-1794186437873.json`](../deploy/preview-superseded-1794186437873.json)).
It stays on chain and still answers. Two things were shown there first:

| | |
|---|---|
| **Upgraded in place** | Block **19822**: the committee added six read circuits ([D33](DECISIONS.md#settled)) with a proposal signed by one Schnorr and one ECDSA member, 5.49 DUST. Every existing verifier key was unchanged, so no redeploy and no record lost; the signed proposal is at [`deploy/maintenance/preview/counter-1.json`](../deploy/maintenance/preview/counter-1.json) |
| **Called by another contract** | A demo listing contract (`ca44281f9667b21c3023ed30de01d21f31a6699cecf2b9cb5f2eaaf8c7532e70`) lists a vehicle only if VINPassport holds a current mileage claim for it, asking through a cross-contract call. One transaction, two calls (`list`, then `holdsAtMost` there), block **20774**, 0.42 DUST ([`deploy/listing.preview-superseded-1794193761228.json`](../deploy/listing.preview-superseded-1794193761228.json)) |

## ODATANO's deployments of this build on preprod (24 and 25 November 2026)

Before ours, ODATANO, the author of NIGHTGATE, deployed this same build on preprod with its own
keys and its own sponsor grant, and ran it end to end: `980a3fd62d8dc67c027e057b082a21c429679df2e179b6f18659da3b02f1d665`
(25 Nov, a full run in blocks 3571270 to 3571648; all 20 of its verifier keys match this tree),
after a first one on 24 Nov. Their records are archived at
[`deploy/preprod-superseded-1795791398953.json`](../deploy/preprod-superseded-1795791398953.json) and
[`deploy/preprod-superseded-1795600789557.json`](../deploy/preprod-superseded-1795600789557.json).

## The earlier preprod contract (ledger 8)

| | |
|---|---|
| **Contract address** | `c9a4733e3d9187e4487014e038a99af16cad0c29fb9fc9fcaa6b0f5350ad10ac` |
| **Deployed** | 1 November 2026, block **3228852** |
| **Deploy transaction** | `7581acbc4822264fe2199f3de739ea11fc2fe283874fe77fc7911c5c149c248d` |
| **Exercised on chain** | full passport run including a disclosure grant, blocks 3229920 to 3230032, one claim refused in-circuit |
| **Contract shape** | 17 circuits: 14 exported, 10 of them provable |
| **Its build** | At the git tag `ledger8-preprod` (`buildId` `a32cf3b309d8a4ac`, compactc 0.31.1), with the tooling that drives it ([D27](DECISIONS.md#settled)) |
| **Its record** | [`deploy/preprod-superseded-1795558430270.json`](../deploy/preprod-superseded-1795558430270.json) |

> **Ledger 9.** Midnight mainnet moved to ledger 9 on 6 November 2026, Preview on 7 November and
> preprod on 9 November (block 3348434). This tree builds the contract with Compact 0.36.0,
> Midnight.js 5 and Wallet SDK 2, and reproduces every hash and commitment of the ledger 8 build,
> so receipts and bundles carry over. It was rehearsed end to end on Preview first, then deployed
> on preprod with our own keys on 27 November and on mainnet on 29 November: deploy, the full guided run, readback, sample
> bundles, and the handover of the maintenance authority to a 2-of-3 committee ([D27](DECISIONS.md#settled), [D28](DECISIONS.md#settled)).
> The ledger 8 contract above is still served by the indexer; its build is at the tag
> `ledger8-preprod`.

## The first preprod contracts (August to October 2026)

Four ledger 8 contracts came before the one of 1 November, each archived when the next replaced it.

| Deployed | Contract address | Block | Fee | Record |
|---|---|---|---|---|
| 28 Aug 2026 | `72e524881363db50ff0bcf6c01fd9de1b550902540f9ca10e4b649df992d553a` | not recorded | built and signed locally | [`deploy/preprod-superseded-1791890717873.json`](../deploy/preprod-superseded-1791890717873.json) |
| 13 Oct 2026 | `c8dc0aa462cc5058e68b0239e89d65b1562520db3ba9eb79daa15685e04f7957` | 2962145 | ODATANO's sponsor | [`deploy/preprod-superseded-1791983184885.json`](../deploy/preprod-superseded-1791983184885.json) |
| 14 Oct 2026 | `314beac1224fe680d0736835829fda85648d901e6556d4fcd0463424b0666f65` | 2977555 | our own wallet | [`deploy/preprod-superseded-1792114323024.json`](../deploy/preprod-superseded-1792114323024.json) |
| 16 Oct 2026 | `2f66c442f14ec98ca59372e14eaa08832f71de9d4aed74aa7bb48140e5d648f5` | 2999411 | our own dust ([D24](DECISIONS.md#settled)) | [`deploy/preprod-superseded-1793508217199.json`](../deploy/preprod-superseded-1793508217199.json) |

Two lessons from these deploys shaped the tooling that runs the live contract.

**The sponsor's refusals were a transit loss.** Before the 13 October deploy, ODATANO's sponsor
refused our bytes for two days with what read like a transaction-format mismatch: it named both
serialization forms it had tried and failed to deserialize. It was not a format problem. The
sponsor was decoding 12,257 bytes where we had built 12,269, because the base64 had been handed
over as a literal argument and sixteen characters had dropped out of a run of near-identical
sixteen-character groups. The bytes on disk were correct the whole time. Transactions now travel to
the sponsor as a file path, and both ends print the character count, the byte count and a sha256 of
the decoded bytes, so the next transit loss is one line of comparison rather than two days of
reading tag names.

**The hardest bug did not throw.** A single call was proven with witnesses as they stood, and an
unarmed holder reads as value zero with a zero salt, so it proved, landed on the public chain, and
wrote a commitment nobody can ever open. The engine now arms the first call itself and the holder
refuses to be read until armed, so a missed arming is a loud build error instead of a quiet zero.

## What the runs exercised

The Compact contract is written, compiles and is
covered by tests, and the three application surfaces (verification, intake console, proof
explorer) run against the compiled circuits with one command (`npm run app`). The contract is
**deployed on Midnight mainnet** (29 Nov 2026, block 3665917,
[`deploy/mainnet.json`](../deploy/mainnet.json)), after the same build on preprod (27 Nov 2026), and has
been **exercised end to end on chain** on both:
registration, five field initialisations, a disclosure grant, a delegated update and four
proven claims, in 14 transactions across blocks 3665963 to 3666346 on mainnet (3602910 to 3603212 on preprod), with a fifth claim
refused in-circuit because the rule held. The run
**authorises a dealership to write that one vehicle, has the dealership write it, then takes
the authorisation back**, so a delegation's whole life cycle is on the public chain rather than
only in the test suite. The reading the dealership wrote stays written and stays stamped with
it, because revoking a grant cannot make it untrue that they wrote it. The same dealership is
**granted the trade view** ([D26](DECISIONS.md#settled)), and that grant outlives the
withdrawal, as the contract documents. **Nine of the thirteen circuits that write ran in this
run**; registrar governance ran on Preview, and the other three are covered by the contract tests.
[`scripts/chain-readback.mjs`](../scripts/chain-readback.mjs) reads the address back from the
public indexer and checks it against the run's receipt: every field's latest commitment and
the grant are on chain, and neither the VIN nor any salt appears in the contract state.
The four proven claims cover **all three proof circuits**, including one that
compares two of the vehicle's own hidden fields and publishes only how far apart they are
allowed to be.
The `/demo/` surface and the intake console write **real transactions to the deployed contract**,
their fees paid by a NIGHTGATE sponsor with our own wallet standing by ([D37](DECISIONS.md#settled)), capped per UTC
day: on this tree, the preprod contract, under `npm run app:chain`. The hosted copy reports chain runs as unavailable, because the host that
served them was cancelled on 10 Oct 2026.
The other pages read committed demo state, so the site
stays fully functional as a static export. The table under
[Where this actually stands](../README.md#where-this-actually-stands) says exactly what does and does not
exist today.

## Running it on the real chain

A fourth surface, `/demo/`, does the same intake against the **deployed contract**
instead of an in-process ledger: real proving, real DUST fees (paid by a NIGHTGATE sponsor,
or by our own wallet for a call the sponsor did not take, [D37](DECISIONS.md#settled)), real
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
and submits ([D37](DECISIONS.md#settled)). Without a sponsor, or for a call it did not take,
our wallet balances it through Midnight.js 5 and Wallet SDK 2, paying from at least two DUST coins
([D27](DECISIONS.md#settled)). Our Preview contract runs the 9 November build, which this
tree refuses; to drive it, check out the tag `preview-2026-11-09`. The deploy wallet's
seed, the receipts and every key stay in a directory beside the repository, never inside it.

The pages take the network from the server's status, the recording or the snapshot, never from
their own text: `site/assets/networks.mjs` names each chain, its indexer and its block explorer.
Preview has no explorer to link yet (on 8 Nov 2026 preview.midnightexplorer.com showed no Preview
blocks, and our deploy came back "not found"), so Preview pages print the keyless indexer query
instead of links that would 404. Setting the explorer there turns the links on everywhere.
[docs/DEMO-MODE.md](DEMO-MODE.md) describes the ledger 8 engine, which packed calls into
batches; that engine is at the tag `ledger8-preprod`.

Its demo ledger is **not hand-written**: `scripts/export-demo-state.mjs` runs the real compiled
circuits through a scripted history and exports the resulting public ledger, asserted clean of
every private value. Two vehicles on purpose: one that proved the four buyer questions, and one
whose clean-history proofs would abort in-circuit, so the page must render *not proven* honestly
rather than inferring a "no".

On a chain, with a NIGHTGATE grant or a funded deploy wallet:

| Command | What it does |
|---|---|
| `node scripts/make-deploy-seed.mjs --network preprod` | Create the deploy wallet's seed outside the repository; prints only the address to fund. Needed only when our own wallet pays, not when a NIGHTGATE sponsor does |
| `node scripts/dust.mjs --network preprod` | NIGHT and DUST in the deploy wallet; `--register` registers NIGHT for DUST, `--split N` splits it into N UTXOs |
| `node scripts/deploy.mjs --network preprod` | Build the deploy and plan its steps; `--submit` deploys, paid by the NIGHTGATE sponsor when one is configured ([D37](DECISIONS.md#settled)), else in DUST from the deploy wallet |
| `node scripts/run.mjs --network preprod` | Plan and simulate the guided run; `--submit` puts it on chain, one call per transaction |
| `node scripts/make-committee-key.mjs --network preprod --member <name>` | Create one maintenance committee member's key; only the verifying key is published |
| `node scripts/maintenance.mjs status --network preprod` | The contract's maintenance authority and circuits as the chain holds them; `handover --submit` hands the authority to the committee |
| `node scripts/maintenance.mjs propose\|sign\|submit` | A committee update: `propose` writes a proposal against the chain's counter, each member `sign`s it on their own machine (the tool rebuilds the update from its readable parts and prints its fingerprint), `submit` checks the signatures and the counter and sends it |
| `node scripts/listing.mjs list --network preprod <vinHash>` | The composability demo: runs the listing's call tree against the live states (`--submit` sends it); `deploy` deploys a listing |
| `node scripts/ask.mjs --network preprod holdsAtMost <vinHash> odometerKm 150000` | Ask the contract one of its read circuits: computed against the indexer's state, or with `--submit` checked by the chain |
| `node scripts/govern.mjs --network preprod --remove D --as A` | One registrar's approval of a change to the registrar set ([D32](DECISIONS.md#settled), [D38](DECISIONS.md#settled)): the dry run shows whether the contract would refuse it, count it, or carry the change out; `--submit` sends it and records it in the deploy record. The approval that makes a majority of the current registrars carries the change: both of two, two of three, three of four |
| `npm run app:chain` | The app with the chain demo on, against the deployed preprod contract (`VINPASSPORT_NETWORK_ID` picks another) |
