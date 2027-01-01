# Count a Word's Occurrences in a Grid

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Count the paths of horizontal and vertical neighbours, without reusing a cell, that spell the word.

## Example

```text
input:  ["ab", "ba"], "ab"
output: 4
```

## Approach

DFS from every cell, marking cells while they are on the current path and **adding** up the results instead of stopping at the first.

## Complexity

- Time: O(R * C * 3^L)
- Space: O(L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
