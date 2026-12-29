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

Serve site directory over HTTP; runtime has no dependencies. Node24 npm test checks the full permutation oracle, every completable clue projection and one-cell edit, exact match arrays, blank and duplicate receipts, line fixtures, geometry, input bounds and transactions. Hosted browser checks actual SVG clue/witness digits and geometry, all preset states, native keyboard and touch, exact table receipts, draft isolation, Apply/Undo/Reset, four widths × two motion settings, strict viewport overflow, local table scroll, custom404 and no errors. These are intended gates until actual hosted evidence.

## Sources and limits

Wichita State University [normal magic squares introduction](https://www.math.wichita.edu/~richardson/mathematics/magic%20squares/magicsquares-intro.html) provides the factual definition and magic sum. Original interface, artwork and independent algorithm; numerical example squares are mathematical facts derived by enumeration. NASA broad independent educational inspiration only, no entry or affiliation. No copied problem text, art, real data, persistence or audio.

[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md). Public source availability does not grant a distribution license.
