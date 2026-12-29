# Magic Sum Register

An independent symbolic arithmetic puzzle workbench for normal three-by-three magic squares. Declare any mixture of digits and blanks, count all valid complete boards consistent with those clues, examine one deterministic witness, and compare the exact eight line sums. No real-world data, identities, allocation or predictions.

![Original balanced tile study](site/art/register.svg)

[Open the register](https://brajesh31-dev.github.io/magic-sum-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Compose a clue board

Each of the nine native fields chooses Blank or one digit 1–9. A complete normal square uses every digit exactly once and each of the three rows, three columns and both main diagonals sums to15. Contradictory clue sets are allowed as study states; they have zero completions, not an invalid interface. Duplicate digits are explicitly listed. The applied clue board, first valid completion and draft clue board share the same geometry; a missing witness is blank. Apply changes distinct drafts, Undo restores prior state and Reset returns to the initial two-clue board. History retains up to32 in-memory snapshots.

| Clue board (zero denotes blank) | Blanks | Completions | First witness |
|---|---:|---:|---|
| 800050000 | 7 | 2 | 816357492 |
| 000000000 | 9 | 8 | 276951438 |
| 850050000 | 6 | 0 | None |
| 000040000 | 8 | 0 | None |
| 816357492 | 0 | 1 | 816357492 |
| 123456789 | 0 | 0 | None |

The initial board fixes an 8 in the upper left and 5 at center. Exactly two completed boards meet the normal constraints: 816357492 and 834159672. Fixing the top-middle 1 selects the first. The repeated-digit preset contains two 5s and is impossible; the wrong-center preset contains no duplicate but still has no complete square. The final nonmagic preset has all nine distinct digits, yet some line sums differ from15. This demonstrates that neither absence of duplicates nor row sum alone is sufficient.

## Exact bounded enumeration

A completed square uses digits1 through9, whose sum is45, so each of three equal rows must sum to15. First independently generate every ordered triple of distinct digits with sum15. Combine three such row triples; retain only combinations in which all nine digits are distinct and every column and both diagonals sum to15. Sorting yields all eight valid normal squares for fixed positions, no identification by rotation or reflection. For any clue board, filter that catalog by the requirement that every nonblank digit equals its corresponding candidate. The count is the number of compatible complete boards, and the first lexicographic candidate is the witness.

The independent oracle enumerates all 9!=362,880 full permutations without using row triples. It verifies all eight line sums directly and obtains eight valid boards. For every masking of every valid board (512 each) and all single-cell edits of those clue projections, compare the complete candidate array, count, witness, blank count and duplicate list. This covers all completable clue boards and systematic nearby contradictions; it is not an exhaustive test of all ten-to-the-ninth partial states. Arbitrary valid clue inputs are handled by exact filtering against the proven full catalog.

Each line receipt reports the sum of currently declared digits and the number of blanks. Witness sum is calculated from the actual complete candidate if one exists. The SVG cells are fixed at x=18+56(column), y=18+56(row), width and height52. Dark clue tiles and light generated tiles indicate source of the digits; all digits are shown textually. No witness uses blank tiles instead of pretend completion.

```mermaid
flowchart TD
 A[Generate ordered distinct row triples sum15] --> B[Combine three rows]
 B --> C[Check all nine unique and remaining lines]
 C --> D[Complete catalog of eight squares]
 E[Draft or applied clue board] --> F[Filter complete catalog]
 D --> F
 F --> G[Exact count and first witness]
 G --> H[Actual board and eight line receipts]
 H --> I[Apply / undo / reset]
```

## Run and verify

Serve site directory over HTTP; runtime has no dependencies. Node24 npm test checks the full permutation oracle, every completable clue projection and one-cell edit, exact match arrays, blank and duplicate receipts, line fixtures, geometry, input bounds and transactions. Hosted browser checks actual SVG clue/witness digits and geometry, all preset states, native keyboard and touch, exact table receipts, draft isolation, Apply/Undo/Reset, four widths × two motion settings, strict viewport overflow, local table scroll, custom404 and no errors. See the completed launch evidence below.

## Sources and limits

Wichita State University [normal magic squares introduction](https://www.math.wichita.edu/~richardson/mathematics/magic%20squares/magicsquares-intro.html) provides the factual definition and magic sum. Original interface, artwork and independent algorithm; numerical example squares are mathematical facts derived by enumeration. NASA broad independent educational inspiration only, no entry or affiliation. No copied problem text, art, real data, persistence or audio.

[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md). Public source availability does not grant a distribution license.

## Verified launch (2026-12-29 UTC)

[Open the deployed register](https://brajesh31-dev.github.io/magic-sum-register/) to explore the actual clue solver. The original source snapshot is `d2724e59c83fdcbd0b1401ff14b3b9ea833f5663` (26 approved paths, 34,081 bytes; exact modes and blob hashes verified).

| Evidence | Completed result |
| --- | --- |
| [Pages workflow](https://github.com/brajesh31-dev/magic-sum-register/actions/runs/52565772907) | Node: three tests passed. Chromium: eight width/motion journeys passed. Static Pages deployment completed. |
| [CodeQL workflow](https://github.com/brajesh31-dev/magic-sum-register/actions/runs/52565773291) | JavaScript/TypeScript and Actions analyses succeeded and uploaded results. |
| Full oracle | 362,880 complete permutations, 141,002 unique clue states and 705,041 checks in the source test. |
| Additional independent oracle | 100,522 distinct clue states and 603,132 checks based on the eight rotations/reflections of Lo Shu, independent of the production ordered row-triple generator. |
| Live register | All preset witness states verified; actual 27 SVG cells, text digits, clue/generated classifications, eight line receipts, keyboard change, draft isolation, Undo and Reset. |
| Repository health | Main only, zero open issues and pull requests; no open CodeQL, Dependabot, malware or secret scanning alerts at verification time. |

### A concrete exploration

Start from `800050000`. The eight completed witness line sums are each 15; the board marks two declared digits as clues and seven generated digits separately. The repeated-digit preset demonstrates a provable contradiction, but does not alter the applied board until Apply. Once applied, there are exactly zero completions, duplicate digit 5, an all-blank witness and em dashes for the unavailable witness sums. Undo recovers the original exact two-solution board. The empty preset gives eight possible boards, the first lexicographic witness `276951438`, and nine generated digits. A wrong center (4) has zero completions despite no duplicated clues. A fully correct board has one witness, whereas the complete sequence `123456789` has none. Reset restores the initial two clues and clears history. Pressing End while the first native select has keyboard focus creates a new draft `900050000` and its independently computed zero-completion receipt, without affecting the applied two-solution board.

All data are fictional symbolic digits within a single page session. The method is educational arithmetic, not a prediction or a real-world allocation tool. Source and Pages publication only; no package, registry submission, distribution license or release is implied. See [verification details](docs/TESTING.md) for exact run evidence and coverage boundaries.
