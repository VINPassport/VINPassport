# The contract

[`contracts/vinpassport`](../contracts/vinpassport). VINPassport's own Compact contract.

## Public ledger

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
superseded without being told. See [D19](DECISIONS.md#settled).

A **slot** is `persistentHash(["vinpassport:field:v1", vinHash, fieldKey])`: domain-separated, so a
slot key cannot collide with any other hash the contract stores, and an observer who does not
already know both the vehicle and the field cannot tell which slot holds what.

## Private state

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

## Circuits

| Circuit | Public arguments | Proves |
|---|---|---|
| `registerPassport` | VIN hash, content root, registrar id | This vehicle is registered once, by a named registrar |
| `initialiseField` | VIN hash, field key, rule | A field exists under a rule fixed for good, without publishing its value; only the vehicle's registrar may create it ([D38](DECISIONS.md#settled)) |
| `recordField` | VIN hash, field key | The caller **knows the current value**, and the change **respects the field's rule** |
| `proveFieldAtMost` | VIN hash, field key, bound | The hidden value is **at or below a public bound** |
| `proveFieldAtLeast` | VIN hash, field key, bound | The hidden value is **at or above a public bound** |
| `proveFieldAtMostField` | VIN hash, two field keys, slack | One hidden field is **at most another hidden field plus a public slack**, publishing only the slack |

The other fourteen proving circuits (writers, grants, reads and governance) are listed under
[Check it yourself](VERIFY.md), step 1.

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
cost of recording a verdict instead of re-proving it on demand ([D19](DECISIONS.md#settled)),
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

It is the first question a serious reader asks, so this section says where the contract
leaves it rather than deferring the whole thing. Three properties narrow the gap to the **first**
write of a field, and all three are in the deployed circuits:

1. **The write is attributable.** `registerPassport` derives the caller's identity in-circuit from
   a witness secret, never from `ownPublicKey()`, and refuses any identity outside
   `allowedRegistrars`, a set given in the constructor (at least two distinct registrars) that
   changes only when a majority of the current registrars approve ([D32](DECISIONS.md#settled), [D38](DECISIONS.md#settled)).
   Only the vehicle's registrar may create a field with `initialiseField`, which fixes its rule;
   `recordField` also accepts the writers it has authorised by name, and each field records which
   identity last wrote it ([D25](DECISIONS.md#settled), [D38](DECISIONS.md#settled)). Who wrote what is on the ledger and stays there.
2. **The rule precedes the value.** A field's integrity rule is written when the field is created
   and cannot be rewritten, so a flattering rule cannot be chosen later ([D18](DECISIONS.md#settled)).
3. **The correction is refused.** Under `neverFalls` a later, lower value fails in-circuit. The
   rollback is not a policy we decline to apply; it is a transaction that does not complete.

What is left is real. Tying one of those on-chain identities to a legal person is an off-chain
admission step, not a cryptographic one, and the first value for a vehicle that joins mid-life is
only as good as the party that entered it. That is why the first customer is the manufacturer:
Euro 7 obliges them from 29 November 2026, and a passport opened on the production line has no
earlier history to misstate. A reading signed at the sensor is Phase 2 and **no date is claimed
for it**. The limit is stated in full in [`docs/ARCHITECTURE.md`](ARCHITECTURE.md).
