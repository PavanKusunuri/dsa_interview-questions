# Smallest Window with All Distinct Characters

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Find the length of the shortest substring containing every distinct character of `s`.

## Example

```text
input:  "aabcbcdbca"
output: 4
```

## Approach

Minimum Window Substring where the target is the set of characters in `s`: expand until all are present, then shrink from the left while they stay present.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
