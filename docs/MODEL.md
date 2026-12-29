# Exact normal magic square catalog

Valid clue word exactly nine digits0..9, zero means blank. Enumerate all ordered length-three triples with distinct digits1..9 and sum15. Combine three rows and retain candidates with nine unique digits and every column and main diagonal sum15. Lexicographically sorted catalog contains8. Filter by all nonzero clue positions; count and first candidate exact. Duplicate clues remain valid states with zero matching candidates rather than invalid input. Partial sum and blanks for each of8 lines, witness sums from actual full candidate.

Independent oracle exhaust all362880 full permutations, check eight explicit sums, then generate all512 masks of every valid square plus every single-cell substitution; compare candidate arrays, count, witness, duplicates/blanks. SVG fixed x18+56col y18+56row, rectangle52×52. Applied/draft separate, history32; no witness renders blank board.
