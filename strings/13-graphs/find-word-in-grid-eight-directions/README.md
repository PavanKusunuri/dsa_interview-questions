# Find a Word in a Grid (8 Directions)

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Return every cell from which the word can be read in a straight line in any of 8 directions.

## Example

```text
input:  ["GEEKS", "XXEXX", "XXXEX"], "GEE"
output: [[0, 0]]
```

## Approach

From every cell, try the 8 direction vectors and compare letter by letter. Unlike Word Search, the path cannot bend.

## Complexity

- Time: O(R * C * 8 * L)
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
