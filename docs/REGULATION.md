# Regulatory basis

Primary sources for every regulatory claim made in this repository. All links go to EUR-Lex, the
official EU law portal: free, no account, all official languages.

---

## The one that matters

### Regulation (EU) 2026/1738: vehicle circularity and end-of-life vehicles

**[Read the full text on EUR-Lex →](https://eur-lex.europa.eu/eli/reg/2026/1738/oj)**

This is the legal basis for VINPassport. It establishes the **Digital Circularity Vehicle Passport**.

| | | Provision |
|---|---|---|
| Published in the Official Journal | 24 July 2026 | n/a |
| Entered into force | 13 August 2026 | Art. 59(1), the twentieth day after publication |
| Generally applies from | 1 September 2028 | Art. 59(2) |
| Passport empowerment (Commission implementing acts) applies from | 14 September 2026 | Art. 59(2), listing Art. 13(6) |
| Scope extends to special purpose vehicles from | 1 September 2029 | Art. 2(1)(b) |
| Manufacturer "circularity strategy" required from | 1 September 2029 | Art. 9(1) |
| **Digital Circularity Vehicle Passport mandatory from** | **1 September 2032** | **Art. 13(1)** |
| Repeals | [Directive 2000/53/EC](https://eur-lex.europa.eu/eli/dir/2000/53/oj) (end-of-life vehicles) and [Directive 2005/64/EC](https://eur-lex.europa.eu/eli/dir/2005/64/oj) (3R type-approval) | n/a |

*Every date above was read from the Official Journal PDF on 2026-09-08, not from secondary analysis.*

**Provisions this project builds on:**

| Provision | Subject | Relevance |
|---|---|---|
| **Article 13** | Digital Circularity Vehicle Passport | **The legal basis.** The passport itself, which VINPassport implements. Cite 13(1), (2), (4), (5), (6) |
| **Recital 46** | Why a passport should exist; the data-carrier framing | Interpretive support **only**. Recitals say *should*, not *shall*, and create no obligations, so never cite it as an article |
| **Article 6** | Minimum recycled content in vehicles | **Plastic only.** 15 % recycled plastic by weight for types approved from 1 Sept 2032, 25 % from 1 Sept 2036 (6(1)); at least 20 % of that target from plastics recycled from end-of-life vehicles (6(2)). Drives field slots 8 and 9 |
| **Article 10** | Declaration on recycled content present in vehicles | The declaration itself, and one of the four items Art. 13(2) requires the passport to carry |
| **Article 11** | Information on removal and replacement of parts, components and materials | Annex VI payload; the first item listed in Art. 13(2) |

#### Two parts of Article 13(6) that shape the design

Read from the Official Journal text on 2026-10-31. Article 13(6) orders implementing acts **by
14 August 2030**. Neither act exists yet, so what follows is the brief the Commission has been
given, not rules in force.

| Provision | What the act must settle | What it means here |
|---|---|---|
| **13(6)(b)(iii)** | *"the availability of the Digital Circularity Vehicle Passport after the manufacturer responsible for the fulfilment of the obligations set out in paragraph 4 ceases to exist or ceases its activity in the Union"* | The legislator has seen the problem of a passport outliving its issuer, **for this passport only**. The Euro 7 EVP, which binds from 29 November 2026, has no equivalent (see [Article 17](#the-implementing-act) of 2025/1707) |
| **13(6)(d)** | *"the conditions for access to the Digital Circularity Vehicle Passport, including the right of access and the relevant rules for the protection of data and the protection of intellectual property rights"* | The legal hook for **different audiences seeing different things**. Until the act is adopted, which audience sees which field is our design, recorded in [D26](DECISIONS.md#settled), and it must be revisited when the act lands |

The same paragraph closes: *"When laying down the rules referred to in the first subparagraph, the
Commission shall take into account the need to ensure a high level of security and privacy."*

**Steel and aluminium are not yet mandated.** Recitals (33) and (34) empower the Commission to set
minimum recycled shares for steel and for aluminium by delegated act. **No target exists today.**
Slots 10 and 11 are held ready for those acts and must not be described as current obligations.

**Article 29 is *Mandatory removal of parts and components for reuse, remanufacturing,
refurbishment***, nothing to do with recycled content. It was cited here for recycled plastic
until 9 September 2026. The Article 46 warning below records an identical kind of slip: a real
article, genuinely relevant to the project, attached to the wrong obligation.

**Not the passport, and a common invisible mistake:**

| Provision | Subject | Why it gets confused |
|---|---|---|
| **Article 46** | Electronic systems (MOVE-HUB) | Governs exchange of the VIN, registration and roadworthiness status between national vehicle registers, and interconnection to the EU Single Window for Customs. Genuinely relevant to provenance (see also Arts. 36, 37, 39, 40), but it is **not** the passport obligation |

> **Why this warning exists.** Until 2026-09-08 this repo cited *Article 46* as the legal basis for
> the passport, in five files. The error came from Recital 46, which genuinely *is* about the
> passport, being recorded as an article. Because Article 46 also exists and is also relevant, the
> mistake was invisible. The tell is the verb: **recitals say *should*, operative articles say
> *shall***. Verified against the OJ PDF: Article 13 is headed "Digital Circularity Vehicle
> Passport"; Article 46 is headed "Electronic systems".

The clause that shapes the architecture is the interoperability requirement: the passport must be
*aligned, interoperable and, where possible, integrated with other vehicle related environmental
passports established under Union law*. That is a direct invitation to dock with the battery
passport below, and note the verb is **interoperate**, not absorb.

VINPassport reads that as a **reference**, not a copy: slot 29 `batteryPassportId` points at an EV's
battery passport, and the battery's own claims stay in that passport where they are authoritative.
Restating them here would create two records that can disagree, so slot 17
`batteryStateOfHealthPct` stays in the reserve ([FIELDS.md](FIELDS.md)). That holds whoever
issues the battery's passport, VINPassport included ([D39](DECISIONS.md#settled), paused since
2026-12-20): the battery's passport is a record of its own, and the car's passport links to it.

---

## The one that binds first

### Regulation (EU) 2024/1257: Euro 7

**[Read the full text on EUR-Lex →](https://eur-lex.europa.eu/eli/reg/2024/1257/oj)**

Euro 7 creates the **Environmental Vehicle Passport (EVP)**, and unlike the circularity passport it
is already law with a date six years earlier. Every provision quoted below was read from the
Official Journal HTML on 2026-10-14.

| Milestone | Date | Source |
|---|---|---|
| Entered into force | 28 May 2024 | twentieth day after publication |
| Commission to adopt EVP implementing acts, M1 and N1 | 29 May 2025 | Art. 14(8)(a) |
| **Applies to new TYPES of M1 and N1** | **29 November 2026** | Art. 21 |
| Applies to all new M1 and N1 vehicles | 29 November 2027 | Art. 21 |
| Commission to adopt EVP implementing acts, heavy and trailers | 29 November 2026 | Art. 14(9)(a) |
| Applies to new types of M2, M3, N2, N3, O3, O4 | 29 May 2028 | Art. 21 |
| Applies to all new M2, M3, N2, N3, O3, O4 | 29 May 2029 | Art. 21 |
| Small-volume manufacturers, M1 and N1 | 1 July 2030 | Art. 21 |

#### The obligation

**Article 7(4)** is the operative provision, and it binds manufacturers:

> Manufacturers **shall issue an EVP for each vehicle** and deliver that passport to the purchaser
> together with the vehicle, extracting the relevant data from sources, such as the certificate of
> conformity and the type-approval documentation. Manufacturers **shall ensure** that EVP data are
> available for display in the vehicle electronic systems or **through a QR code**, or any similar
> method, and that EVP data can be transmitted from on- to off- board.

**Article 3(68)** defines what it holds: *"a record in digital form that contains information on the
environmental performance of a vehicle at the moment of registration"*, covering pollutant emission
limits, CO2 emissions, fuel consumption, electric energy consumption, electric range, engine or
electric motor power, and **battery durability and other related values**.

**Article 4(10)** extends the data beyond the moment of registration:

> Those data shall cover data from the EVP, the OBM system and the OBFCM device, **including
> lifetime values**, and the **state of health of the traction battery**.

#### Why this provision in particular is the one to build against

<!-- disclosure-ok: Article 4(7) of Reg (EU) 2024/1257, quoted verbatim from the OJ -->

**Article 4(7)** requires manufacturers to design vehicles so as to **minimise tampering
vulnerabilities**, and the list of what must be protected is the subject matter of this repository:

> Manufacturers **shall** design, construct and assemble vehicles of categories M1, M2, M3, N1, N2
> and N3 in such a way as to **minimise vulnerabilities**, arising in all phases of their
> life-cycle, that may lead to **tampering** with the following:
> (a) fuel and reagent injection system, (b) engine and engine control units,
> **(c) traction batteries and related management systems, (d) odometer,**
> (e) pollution control systems, (f) electric motor and related control units,
> (g) OBFCM device, (h) OBD system, (i) OBM system, and **(j) EVP.**

<!-- /disclosure-ok -->

A ledger that refuses the write when a value moves the wrong way is a direct answer to 4(7)(d) and
4(7)(j). This is the closest thing in current EU law to a statutory requirement for what the
`vinpassport` contract does, and it binds **five years and nine months before** the Digital
Circularity Vehicle Passport does.

#### The implementing act

**Article 14(4)(t)** empowers the Commission to specify *"the format and data and off-board
communication methods for the EVP"*. For M1 and N1 that act is **Commission Implementing Regulation
(EU) 2025/1707** of 25 July 2025,
[OJ L, 5.9.2025](https://eur-lex.europa.eu/eli/reg_impl/2025/1707/oj/eng), in force on the
twentieth day after publication (Art. 20).

> **Read from the Official Journal on 2026-10-14.** This section recorded the act as unread,
> because EUR-Lex answers an automated request for it with `202` and an empty body. It serves the
> text normally to a browser, and the ELI path for an implementing act is `/eli/reg_impl/`, not
> `/eli/reg/`. The secondary sources summarised here before turned out to be accurate, which is
> worth recording as calibration and is still not a reason to have relied on them.

**Article 17** carries the obligation: the manufacturer issues an EVP for each vehicle (17(1)),
with the data and format of Annex V (17(2)), reachable off board by digital means (17(3)), and

> 4. The manufacturer shall ensure that EVP data are **accessible for at least 20 years** after the
> date of manufacture of the vehicle.

Article 17 has a fifth paragraph, missing from this file until 2026-10-31:

> 5. In the case of a multi-stage type-approval, the manufacturer referred to in paragraphs 1 to 4
> shall be understood as the **manufacturer of the base vehicle**, and the EVP data shall refer to
> the base vehicle.

So a van finished by a body builder carries the base manufacturer's EVP, and the twenty years are
the base manufacturer's to keep. **No paragraph names anyone else**: full-text searches of this act,
of Reg (EU) 2024/1257 and of Reg (EU) 2018/858 find no provision for EVP data once the manufacturer
stops providing it. The circularity passport is different, see
[Article 13(6)](#two-parts-of-article-136-that-shape-the-design) of 2026/1738.

**Annex V** is the specification. The points that decide an implementation:

| Point | What it requires |
|---|---|
| 3.1.1 | The EVP is issued per vehicle and delivered to the purchaser with it, by digital means |
| 3.2.1 | Manufacturers keep EVP data reflecting updates in the relevant CoC fields |
| 4.1.1 | EVP data available for display **through a QR code** |
| 4.1.2 | Printed or engraved on the vehicle, visibly, legibly and indelibly, reachable without disassembly, its location named in the owner's manual |
| 4.1.3 | Or shown on an in-vehicle display, within five screens of the default one |
| 4.1.4 | High contrast, and a size a commonly available reader can read |
| 4.2.1 | The website must be **accessible to persons with disabilities**, per [Directive (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj) |
| 4.2.2 | Reached over a **secure web link**; the code goes to a unique vehicle-specific page, or to a generic landing page where onward navigation may ask for the **VIN** |
| 4.2.3 | *"Access to EVP data shall not require additional software, user registration or the provision of any other data besides the vehicle's VIN."* |
| 4.2.4 | Available in the official languages of the Union institutions |

Recital (14) names the standard: the QR code *"should respect the guidelines of ISO/IEC Standard
18004:2024"*. Article 2(9) defines it as *"a machine-readable matrix code that links to
information"*.

#### What the implementing act settles, and what it does not

Four choices here were made on other grounds and turn out to be the ones the act names:

- the QR encoder follows **ISO/IEC 18004** rather than the convenient library behaviour where the
  two disagree, which is recital (14) ([`site/assets/qr.mjs`](../site/assets/qr.mjs));
- the code resolves straight to a **vehicle-specific page**, so nothing has to be typed: the first
  limb of 4.2.2 rather than the landing-page fallback;
- `/verify/` needs **no wallet, no account, no login and no software**, which is 4.2.3;
- every page carries a `<main>` landmark, a way past the bar and a WCAG AA contrast floor, which is
  what 4.2.1 asks for through Directive (EU) 2019/882.

What it does not settle:

- ~~**Appendix 1 to Annex V lists the EVP parameters against CoC field identifiers.** Whether our
  panel aligns is an open question.~~ **Read 18 October 2026. It does not align, and the gap is
  the useful finding.** See the next section.
- The EVP holds environmental performance **at the moment of registration**, updated when the CoC
  fields change (3.2.1). A service history is not within its scope. Euro 7 is what puts a QR code,
  a 20 year data duty and a tampering duty on the manufacturer; the rest of what VINPassport records
  sits beside it under the circularity passport.

#### Appendix 1 to Annex V, read 18 October 2026

Source: [Implementing Regulation (EU) 2025/1707](https://eur-lex.europa.eu/eli/reg_impl/2025/1707/oj),
Annex V Appendix 1, read in a browser because EUR-Lex answers an automated request with `202`.

Five tables, restated here against their Certificate of Conformity field identifiers:

| Table | What it carries | CoC fields |
|---|---|---|
| 1. General vehicle information | Approval certificate number, date approval granted, make, **VIN**, date of manufacture, commercial name | 0.1, 0.2.1, 0.10, 0.11, 0.11(b) |
| 2. Vehicle family identifiers | PEMS family; **OBM family and battery durability family are marked Reserved** | 0.2.3.3 |
| 3. Powertrain data | Maximum net power, combustion engine and electric motor | 27.1, 27.3 |
| 4. Pollutant emissions | WLTP highest values for CO, NOx, NMHC, THC, THC+NOx, particle mass, particle number | 48 |
| 5. CO2, fuel consumption, electrical energy | WLTP values across the phases, electric range, and the OVC-HEV charge-sustaining, charge-depleting, weighted and equivalent-range rows | 49.1, 49.2, 49.4, 49.5 |

**About 20 discrete values for a conventional M1, nearer 45 for a plug-in hybrid**, and every one
of them is fixed at type approval.

**What this settles, and it is not what we assumed.** The EVP is an emissions and type-approval
record. **The odometer is not an EVP parameter. Neither is accident history, write-off status,
owner count, flood damage or service history.** None of the fields the fraud story is built on
appear in Appendix 1. Our 32-slot panel was built from the circularity passport and from what a
buyer asks, and that was the right source: the two documents answer different questions.

**Three distinct duties, which had been running together in our own material:**

<!-- disclosure-ok: restates Arts. 4(7), 4(10) and 17 of Reg (EU) 2024/1257 and Annex V of Reg (EU) 2025/1707. Quoted law, not a finding about this codebase. -->

| Provision | Duty | Changes over life? |
|---|---|---|
| **Art. 17, Annex V, App. 1** | Issue an EVP of the parameters above; keep it **accessible 20 years**; reflect updates **in the relevant CoC fields** (3.2.1) | Essentially never. CoC fields move only on re-approval |
| **Art. 4(10)** | Data available must cover the EVP, OBM and OBFCM, **including lifetime values** and traction battery state of health | **Yes.** This, not the EVP, is where odometer-adjacent and degradation data sit |
| **Art. 4(7)(d), (j)** | Design, construct and assemble so as to **minimise tampering vulnerabilities**, across **all phases of the life-cycle**, for the odometer and for the EVP | A design duty, discharged continuously |

<!-- /disclosure-ok -->

The ratchet answers 4(7)(d) and 4(7)(j). It is not an Appendix 1 obligation and must not be sold as
one. The accurate claim is that a ledger refusing a backward write is a life-cycle anti-tampering
measure under 4(7), and that lifetime values fall under 4(10), while the EVP itself is a static
emissions record we can carry cheaply alongside both.

#### What this changes

The circularity passport is our legal basis and does not move. What Euro 7 adds is a **customer with
a date**: manufacturers of new M1 and N1 types, obliged from 29 November 2026 to issue a tamper
resistant digital environmental record per vehicle, carrying odometer-adjacent lifetime values and
battery state of health, reachable by QR.

Note the overlap with [Regulation (EU) 2023/1542](#regulation-eu-20231542-batteries-and-waste-batteries):
battery state of health appears in both, four months apart. A single record that satisfies the EVP
and composes with a battery passport is a stronger position than either alone.

---

## The one it must interoperate with

### Regulation (EU) 2023/1542: batteries and waste batteries

**[Read the full text on EUR-Lex →](https://eur-lex.europa.eu/eli/reg/2023/1542/oj)**

Establishes the **battery passport** under Article 77, mandatory from **18 February 2027**, five
years ahead of the vehicle passport.

Scope is the battery, **not** the vehicle: EV batteries (any capacity), LMT batteries (any
capacity), and industrial batteries above 2 kWh. An OEM is caught because it places a battery on the
market inside a vehicle, but this regulation gives the *vehicle* no passport.

This matters for VINPassport in three ways. It is the interoperability target named by 2026/1738.
It is already implemented on the same stack we are building on: [NIGHTPASS](https://github.com/ODATANO/NIGHTPASS)
is a battery passport on NIGHTGATE. And [D39](DECISIONS.md#settled) settled that VINPassport
would issue battery passports itself, for the economic operator that places the battery on the
market, as an operator it authorises in writing (Art. 77(4)); that work is paused since 2026-12-20.

| Reg (EU) 2023/1542 | What it says | What it means for us |
|---|---|---|
| **Art. 77(2)**, Annex XIII | Four sets of information: the model's public facts (point 1); composition, dismantling and safety for persons with a legitimate interest and the Commission (point 2); test results for notified bodies, market surveillance authorities and the Commission (point 3); one battery's performance, state of health, status, charge cycles and negative events, *"accessible only to persons with a legitimate interest"* (point 4) | One record, each audience handed the openings it is owed ([D26](DECISIONS.md#settled)). Unlike the vehicle tiers these do not nest: authorities do not see point 4 |
| **Art. 77(3)** | A QR code links to a unique identifier the economic operator attributes, under ISO/IEC 15459-1 to -6 | Which issuing agency's code we use is open ([Q11](DECISIONS.md#open)) |
| **Art. 77(4)** | The operator keeps the information accurate, complete and up to date, and *"may give written authorisation to any other operator to act on its behalf"* | The basis on which we would issue |
| **Art. 77(5)** | Open standards, an interoperable format, *"without vendor lock-in"*, machine-readable, structured and searchable | Apache-2.0 throughout |
| **Art. 77(7)** | A battery prepared for re-use or repurposing, repurposed or remanufactured gets a new passport *"linked to the battery passport or passports of the original battery or batteries"*; responsibility passes to whoever places it on the market again | A link to the first passport, never a copy |
| **Art. 77(8)** | *"A battery passport shall cease to exist after the battery has been recycled"* | What this asks of commitments on a public ledger is open ([Q12](DECISIONS.md#open)) |
| **Art. 77(9)** | An implementing act names the persons with a legitimate interest, due by 18 August 2026 | Reported as a draft on 20 December 2026, not confirmed in the Official Journal ([Q13](DECISIONS.md#open)) |
| **Art. 78(b), (c), (d)** | Access free of charge; data stored by the operator or one it authorises, who may not sell, re-use or process it beyond the service | Reading costs nothing; we hold a maker's battery data only to run its passports |
| **Art. 78(e)** | The passport stays available after the operator ceases | The anchors stay on Midnight; who serves the openings then is part of [Q12](DECISIONS.md#open) |
| **Art. 78(f), (g)** | Rights to introduce, modify or update information restricted; data authentication, reliability and integrity ensured | Writers admitted per record ([D25](DECISIONS.md#settled)), every change anchored |
| **Art. 14(2)** | Read-only access to the state-of-health data in the battery management system for whoever legally purchased an LMT or electric vehicle battery, including to evaluate residual value | The holder can show a buyer a bound, never the value |

Read in the consolidated text of 13 August 2026 on EUR-Lex on 20 December 2026. Of Articles 77
and 78, only Art. 77(10) changed since the original: Reg (EU) 2024/1781 added it, and the operator
uploads the unique identifier to the registry of Art. 13(1) of that regulation.

---

## The one that is not the basis, but is a required alignment target

### Regulation (EU) 2024/1781: Ecodesign for Sustainable Products (ESPR)

**[Read the full text on EUR-Lex →](https://eur-lex.europa.eu/eli/reg/2024/1781/oj)**

ESPR is the EU's general Digital Product Passport framework, and it is the one most people reach for
when they hear "digital product passport". **It excludes vehicles, for what their own law covers.**

Article 1(2)(h) carves out vehicles within the scope of [Reg 167/2013](https://eur-lex.europa.eu/eli/reg/2013/167/oj),
[Reg 168/2013](https://eur-lex.europa.eu/eli/reg/2013/168/oj) and
[Reg 2018/858](https://eur-lex.europa.eu/eli/reg/2018/858/oj), and only *"in respect of
those product aspects for which requirements are set under sector-specific Union legislative acts
applicable to those vehicles"*. *Corrected 31 Oct 2026 from the operative
text:* this section used to say ESPR "explicitly excludes vehicles", which is broader than the
carve-out. Recreational craft are not among the vehicles it names; see
[Other vehicle classes](#other-vehicle-classes-read-31-october-2026).

**Do not cite ESPR as the basis for a vehicle passport.** It is a factual error, and an easy one for
a regulator or an investor to catch. Regulation 2026/1738 is the correct and only
citation for a vehicle-level passport obligation. This is recorded as a standing warning in
[DECISIONS.md D3](DECISIONS.md#settled).

**But ESPR is not irrelevant: alignment with it is mandatory.** Article 13(1) requires that the
passport *"shall be aligned, interoperable and, where possible, integrated with other vehicle
related environmental passports established under Union law … and with other relevant passports
established pursuant to Regulation (EU) 2024/1781."* Recital 46 names ESPR among the instruments the
passport should be consistent with.

Both statements hold at once, and the distinction is the whole point:

| | ESPR |
|---|---|
| **As legal basis** | ❌ Excluded: Art. 1(2) carves out vehicles |
| **As alignment target** | ✅ Required: Art. 13(1), operative and binding |

So the ESPR Digital Product Passport technical stack and its EN standards are the data model to
build **against**, not an adjacent regime to ignore. When correcting this section, do not resolve
the tension by deleting the exclusion warning above: both halves are load-bearing.

---

## Other vehicle classes, read 31 October 2026

Read in full from EUR-Lex for the home page's "Beyond the car" section, which claims nothing these
provisions do not support. **None of these classes is required to carry a vehicle passport today**,
so a passport for them is sold on what it does at resale, not on a duty.

| Class | Provision | What it says |
|---|---|---|
| Motorcycles, mopeds, quads | Reg (EU) 2026/1738 **Art. 2(1)(e)** | The regulation applies to L-category vehicles from 1 September 2031 |
| | 2026/1738 **Art. 2(4)(f)** | Article 13, the Digital Circularity Vehicle Passport, does not apply to L-category vehicles |
| | 2026/1738 **Art. 2(2)(b), (i)** | L-category vehicles produced in small series, and L1e-A and L1e-B cycles designed to pedal, are outside the regulation |
| | 2026/1738 **Art. 56(2)(a)** | By 31 December 2035 the Commission evaluates extending Chapters II and III, and Chapter IV Section II, to L-category vehicles |
| All-terrain quads, side-by-sides | Reg (EU) No 168/2013 **Art. 4(2)(g)(ii)** | L7e-B heavy all terrain quad: L7e-B1 all terrain quad and L7e-B2 side-by-side buggy. Art. 2(1) brings them, and enduro and trial motorcycles, into scope although Art. 2(2)(g) excludes other off-road vehicles |
| Pedal-assist e-bikes | 168/2013 **Art. 2(2)(h)** | Pedal cycles with a motor of 250 W or less, cut off at 25 km/h, are not L-category vehicles |
| E-bike and e-motorcycle batteries | Reg (EU) 2023/1542 **Art. 3(1)(11)** | LMT battery: sealed, 25 kg or less, traction for wheeled vehicles powered by a motor alone or with human power, including L-category |
| | 2023/1542 **Art. 3(1)(14)** | Electric vehicle battery: includes L-category traction batteries over 25 kg |
| | 2023/1542 **Art. 14(1), (2)** | From 18 August 2024 the battery management system of LMT and electric vehicle batteries holds up-to-date state-of-health and expected-lifetime data (Annex VII), with read-only access for whoever legally purchased the battery, among other purposes for evaluating its residual value or remaining lifetime (point (b)) |
| | 2023/1542 **Art. 77(1), (2)** | Every LMT and electric vehicle battery placed on the market from 18 February 2027 has a battery passport, with information for the public, for authorities, and for persons with a legitimate interest |
| Boats, jet skis | Directive 2013/53/EU **Art. 3(2), (3)** | Recreational craft: 2.5 to 24 m hull, sports and leisure. Personal watercraft: under 4 m, water-jet propelled, ridden on rather than in |
| | 2013/53/EU **Annex I, Part A, point 2.1** | Each watercraft carries an identification number: manufacturer's country and code, serial number, month and year of production, model year |
| | Reg (EU) 2024/1781 **Art. 1(2)(h)** | ESPR's vehicle carve-out names vehicles under 167/2013, 168/2013 and 2018/858 only; recreational craft are not among them |

Two consequences for the product. The battery passport's access split (2023/1542 Art. 77(2)) has
three audiences, as our tiers do ([D26](DECISIONS.md#settled)), though its levels do not nest, so an
e-bike passport can point at a battery passport rather than repeat it, as the car panel's
`batteryPassportId` does. And "no EU
law we have read requires a passport" for a boat is a statement about these texts, not a search of
all Union law: an ecodesign delegated act could reach recreational craft, and none was looked for.

### Motorhomes, read 10 November 2026

Read in full from EUR-Lex for the Lifestyle page, which names motorhomes. Unlike the classes above,
**a new motorhome does carry a vehicle passport by law, but it is the base vehicle's**, and the
circularity passport never reaches it.

| Provision | What it says |
|---|---|
| Reg (EU) 2018/858 **Art. 3(31)** | *"'special purpose vehicle' means a vehicle of category M, N or O having specific technical features that enable it to perform a function that requires special arrangements or equipment"* |
| 2018/858 **Annex I, Part A, point 5.1** | Motor caravan, code SA: *"A vehicle of category M with living accommodation space"* and the minimum equipment listed there |
| 2018/858 **Art. 4(1)(a)(i)** | M1 is *"not more than eight seating positions in addition to the driver's seating position"*; the definition sets no mass limit, so a motorhome is normally M1 |
| Reg (EU) 2024/1257 **Art. 2** | Euro 7 applies to M1 to N3 vehicles *"including those designed and constructed in one or more stages"* |
| 2024/1257 **Art. 7(4)** | *"Manufacturers shall issue an EVP for each vehicle and deliver that passport to the purchaser together with the vehicle"* |
| 2024/1257 **Art. 10(4), (5)** | New M1 and N1 types from 29 November 2026; every new M1 and N1 vehicle from 29 November 2027 |
| Implementing Reg (EU) 2025/1707 **Art. 17(5)** | *"In the case of a multi-stage type-approval, the manufacturer referred to in paragraphs 1 to 4 shall be understood as the manufacturer of the base vehicle, and the EVP data shall refer to the base vehicle."* |
| Reg (EU) 2026/1738 **Art. 2(1)(b)** | The regulation applies to M1 and N1 special purpose vehicles from 1 September 2029 |
| 2026/1738 **Art. 2(5)(i)** | Article 13, the Digital Circularity Vehicle Passport, does not apply to special purpose vehicles |
| 2026/1738 **Art. 2(2)(g)** | Trailer caravans (2018/858 Annex I, point 5.6) are outside the regulation |

So the motorhome passport is the van or chassis maker's EVP, and it says nothing about the living
space: habitation checks, damp reports and conversion work are ours to record. Our passport links to
the base vehicle's EVP rather than repeating it, as the car panel links to a battery passport. Never
imply that the 2032 circularity passport reaches motorhomes: Art. 2(5)(i) excludes it.

### Working machinery, read 16 and 19 December 2026

Read for the Industrial page, which covers farm, construction, forestry, lifting and warehouse
machines. **None of these machines is required to carry a vehicle or product passport**, so, like
the classes above, a passport for them is sold on what it does at resale, not on a duty.

| Provision | What it says |
|---|---|
| Reg (EU) 2026/1738 **Art. 2(1)(a) to (e)** | The regulation applies to M1 and N1 vehicles; to M1 and N1 special purpose vehicles from 1 September 2029; to M2, M3, N2, N3 and O vehicles, and their special purpose vehicles, from 1 September 2031; and to L-category vehicles from 1 September 2031. No agricultural or forestry vehicle category and no machinery is listed (read 19 December from EUR-Lex, in a browser) |
| Reg (EU) No 167/2013 **Art. 2(1)** | Type approval of agricultural and forestry vehicles covers *"(a) tractors (categories T and C); (b) trailers (category R); and (c) interchangeable towed equipment (category S)"*. Combines and earth-moving machines fall outside these categories (Art. 4, read 16 December); whether a given forestry machine is a tractor was not checked, so the page claims nothing about it (Art. 2(1) read 19 December, legislation.gov.uk text of the regulation) |
| Implementing Reg (EU) 2015/504 **Annex IV, point 3** | A tractor's VIN complies with ISO 10261:2002 or ISO 3779:2009 |
| Reg (EU) 2023/1230 **Art. 10(5)** | Machinery bears *"any batch or serial number or other element allowing identification"*; the regulation applies from 20 January 2027 (Art. 54). The 17-character product identification number of ISO 10261 is industry practice for earth-moving machines, not a legal duty |
| ESPR working plan, COM(2025) 187 | The 2025 to 2030 plan lists steel, aluminium, textiles, furniture, tyres and other products; no machinery and no tractors |
| Reg (EU) 2023/1542 **Art. 77(1)** | Industrial batteries over 2 kWh, like LMT and electric vehicle batteries, carry a battery passport from 18 February 2027. The machine's passport links to it, never copies it, and VINPassport may issue that battery passport too ([D39](DECISIONS.md#settled), paused since 2026-12-20) |
| Lifting Operations and Lifting Equipment Regulations 1998 (Great Britain) **reg. 2(1)** | *"'lifting equipment' means work equipment for lifting or lowering loads"*, and *"'load' includes a person"*: telehandlers, cranes, work platforms and forklifts all qualify (read 19 December) |
| LOLER **reg. 9(3)(a)** | Lifting equipment exposed to deterioration is thoroughly examined at least every 6 months if it lifts people, at least every 12 months otherwise, or under an examination scheme (current text read 19 December; later amendments touch other paragraphs) |
| LOLER **reg. 9(4)** | No lifting equipment leaves an employer's undertaking, or is used after coming from another's, *"unless it is accompanied by physical evidence that the last thorough examination required to be carried out under this regulation has been carried out"* |

Not law, but named on the page: the **CESAR scheme** (Construction and Agricultural Equipment
Security and Registration), owned by the Construction Equipment Association and operated by
Datatag, keeps a database available to every UK police force
([thecea.org.uk/cesar-scheme](https://thecea.org.uk/cesar-scheme), read 19 December). No public
machinery theft register was found in the EU, so the page shows a theft answer as not proven until
a register writes to the passport.

Not read, and so not claimed: the Machinery Regulation beyond Articles 10(5) and 54; ISO 10261
itself (paywalled), which `/scan/` needs before it accepts a PIN; national inspection rules for
lifting equipment in EU member states; and whether a machine's operating hours are data its user
may request under the Data Act (Reg (EU) 2023/2854, Art. 4(1), recital 14), which is a question for
counsel.

## Pending, not law: odometer recording in the 2025 roadworthiness package, read 1 November 2026

Proposal [COM(2025) 180](https://data.consilium.europa.eu/doc/document/ST-8255-2025-INIT/en/pdf),
procedure [2025/0097(COD)](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0097(COD)),
amending Directives 2014/45/EU and 2014/47/EU. Trilogues are under way (the first on 2 July 2026,
the second on 20 October 2026); no provisional agreement, adopted text or Official Journal
publication was found. **Nothing in this section may be relied on as law**, and no decision rests
on it.

| Text | Provision | What it says |
|---|---|---|
| Commission proposal, 24 April 2025 | new **Art. 4a(1)** of 2014/45 | Member States record odometer readings in a national database or vehicle register: testing centres and *"any service provider who issues an invoice or other document in connection with any repair or maintenance work"*; manufacturers transmit the readings of connected vehicles *"every three months"* |
| | **Art. 4a(2), (3)** | The history is available to inspectors, the holder of the registration certificate and competent authorities; potential buyers are informed *"about the availability"* of it |
| [Council general approach](https://data.consilium.europa.eu/doc/document/ST-15613-2025-INIT/en/pdf), 4 December 2025 | **Art. 4a(1)** | Recording *"in connection with periodic roadworthiness tests of category M1 and N1 vehicles"* and when *"repairers authorised by vehicle manufacturers"* work on them |
| [Parliament mandate](https://www.europarl.europa.eu/RegData/seance_pleniere/textes_deposes/rapports/2026/0139/P10_A(2026)0139_EN.pdf), A10-0139/2026, confirmed 21 May 2026 | amended Art. 4a and new Art. 4b | Repair work *"amounting to one hour or more on a vehicle of category M1 and N1"*; a website telling prospective buyers how to *"request and obtain, free of charge and prior to purchase, a record of the odometer history"* of a vehicle registered in any Member State |

What follows from the texts, if any of them is adopted: passenger cars and vans (M1, N1) get a
public odometer record in each Member State, applying two years (Commission, Parliament) or three
years (Council) after entry into force. The Council and Parliament both limit the duty to M1 and
N1, so motorcycles, quads and boats stay outside it, and the "Other vehicle classes" above stands.
No text names dealers, requires a reading at the moment of sale, or mentions a ledger.

**Open question:** once a national record exists, whether a passport's odometer field should cite
it as an authoritative writer.

## Verification status

Article numbers (46, 29), the repeals, and the OJ publication date were read from the EUR-Lex text
of 2026/1738 directly.

**Euro 7 was read from the Official Journal on 2026-10-14.** Articles 3(68), 4(7), 4(10), 7(4),
14(4)(t), 14(8)(a), 14(9)(a) and 21 are quoted from the EUR-Lex HTML of 2024/1257, not from
summaries.

**Commission Implementing Regulation (EU) 2025/1707 was read the same day**, after an automated
fetch was refused: EUR-Lex returns `202` with an empty body to a script and the full text to a
browser. Recital (14), Article 2(9), Article 17 and Annex V points 2.1 to 4.2.5 are quoted from the
EUR-Lex HTML at `/eli/reg_impl/2025/1707/oj/eng`. Appendix 1 to Annex V, the parameter table, was
worked through on 2026-10-18 (see [above](#appendix-1-to-annex-v-read-18-october-2026)).

**Read again on 2026-10-31, in a browser, from EUR-Lex:** Article 17 of 2025/1707 in full (which
added 17(5)), Article 13 of 2026/1738 in full (13(1) confirms the 1 September 2032 date from the
operative text, and 13(6)(b)(iii) and (d) are quoted above), and Article 75(2) of Reg (EU)
2018/858. Full-text searches of 2025/1707, 2024/1257 and 2018/858 for cessation, insolvency and
succession found nothing on EVP data.

Dates for entry into force and general application of 2026/1738 come from secondary legal analysis
rather than the operative articles. They are consistent across multiple independent
sources, but **confirm against the final provisions before using them in anything that matters**, whether a
submission, a partner conversation, or a compliance claim.

Nothing in this repository should be represented as legal advice.
