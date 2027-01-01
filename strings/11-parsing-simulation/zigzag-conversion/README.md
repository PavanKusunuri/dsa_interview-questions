# Zigzag Conversion

**Difficulty:** Medium · **Source:** [LeetCode 6](https://leetcode.com/problems/zigzag-conversion/)

## Problem

Write `s` in a zigzag over `num_rows` rows and read it row by row.

## Example

```text
input:  "PAYPALISHIRING", 3
output: "PAHNAPLSIIGYIR"
```

## Approach

Simulate: append each character to the current row and flip direction at the top and bottom rows. One row is a special case.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
