# Prison Cells After N Days

**Difficulty:** Medium · **Source:** [LeetCode 957](https://leetcode.com/problems/prison-cells-after-n-days/)

## Problem

State of eight prison cells after `n` days of the neighbour rule.

## Example

```text
input:  [0, 1, 0, 1, 1, 0, 0, 1], 7
output: [0, 0, 1, 1, 0, 0, 0, 0]
```

## Approach

The states repeat with a period that **divides 14**, so reduce `n` first.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
