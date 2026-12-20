# Check it yourself

This is the shortest path to seeing whether what this repository and passport.vin claim holds.

**1. The contract compiles.** The committed build carries its own provenance:

```bash
cat contracts/vinpassport/src/managed/vinpassport/compiler/contract-info.json
```

> `"compiler-version": "0.36.0"`, `"language-version": "0.28.0"`, `"runtime-version": "0.21.0"`,
> the ledger 9 line ([D27](DECISIONS.md#settled)). Twenty-six exported circuits: twenty
> proving ones, plus six pure helpers. Seven of the proving ones only read (`isRegistered`,
> `registrarOf`, `commitmentOf`, `holdsAtMost`, `holdsAtLeast`, `holdsGrant`, `isRegistrar`), so
> another contract can ask this one in the same transaction ([D33](DECISIONS.md#settled)); every
> one that writes emits an event naming the record it changed ([D29](DECISIONS.md#settled)), and
> `approveRegistrarChange` changes the registrar set and `approvePassportChange` corrects a passport or hands it to another registrar, each once a majority of the current registrars approve, while `withdrawApproval` takes an approval back ([D32](DECISIONS.md#settled), [D38](DECISIONS.md#settled)). `registrarIdOf` derives a registrar's public identity from a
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
[`deploy/mainnet.json`](../deploy/mainnet.json). Mainnet's indexer is served by Blockfrost, so reading
it needs a free project id for mainnet:

```bash
curl -s -X POST https://midnight-mainnet.blockfrost.io/api/v0 -H 'Content-Type: application/json' -H "project_id: $BLOCKFROST_MIDNIGHT_MAINNET" -d '{"query":"{ contractAction(address: \"4055bcab68f44f60635c78125262a7deb0bc5bc3a4d52182ff31f4d71bf21789\", offset: { transactionOffset: { hash: \"3a451b0398e0d0520c0dd135c7d7cc5a8933e547e68e7ddfdf3f106a39e73fd3\" } }) { __typename transaction { hash block { height } } } }"}'
```

> Returns a `ContractDeploy` with that transaction hash in block 3665917, which is what it returned
> when this query was run on 29 November 2026. With the id set, `node scripts/chain-readback.mjs --network mainnet`
> reads the contract back, and `node scripts/maintenance.mjs status --network mainnet` reads its
> maintenance authority and compares both with the record.

The same build runs on **Midnight preprod**, committed at [`deploy/preprod.json`](../deploy/preprod.json);
the preprod query further down checks it the same way.

Our earlier contract on **Midnight Preview**, the 9 November build, is committed at
[`deploy/preview.json`](../deploy/preview.json). Preview's indexer is open, so this needs no key:

```bash
curl -s -X POST https://indexer.preview.midnight.network/api/v4/graphql -H 'Content-Type: application/json' -d '{"query":"{ contractAction(address: \"22723f4a56a61d2c8f87f7327b8b40cba13612a493ea6282ed6607d9788af7cd\", offset: { transactionOffset: { hash: \"bc1a94072237ee6173db865f06d6cc9f034c4aedb7792e12616d9bba90eb0b5b\" } }) { __typename transaction { hash block { height } } } }"}'
```

> Returns a `ContractDeploy` with that transaction hash in block 28785, which is what it returned
> when this command was last run on 27 November 2026. Before anything submits, the deploy and the
> runner compare the build on disk with the record's manifest and verifier-key hashes, so this tree
> refuses the Preview contract; drive it from the tag `preview-2026-11-09`.

On ledger 8 the contract was deployed to preprod before it moved to ledger 9 on
9 November 2026 (block 3348434); the indexer still serves its state, and its record is
[`deploy/preprod-superseded-1795558430270.json`](../deploy/preprod-superseded-1795558430270.json).
That address holds the **build of 1 November 2026**: fourteen exported circuits, ten of them proved, adding the
disclosure grants ([D26](DECISIONS.md#settled)) to the registrar authority and the
per-vehicle writer list ([D25](DECISIONS.md#settled)). We paid the fee ourselves, out of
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
> August 2026 deploy diverged the same way through ODATANO's sponsor, which returned a 33-byte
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

**5. Read the contract itself.** It is commented for a reader who does not know Compact: [`contracts/vinpassport/src/vinpassport.compact`](../contracts/vinpassport/src/vinpassport.compact).

**6. The honest limits are written down, not buried.** [`docs/ARCHITECTURE.md`](ARCHITECTURE.md)
§ *The trust gap* states plainly what this does not prove, and [CONTRACT.md](CONTRACT.md#what-this-does-not-prove) adds what a
proof here does not show.
