# Count Submatrices With Equal Frequency of X and Y

**Difficulty:** Medium · **Source:** [LeetCode 3212](https://leetcode.com/problems/count-submatrices-with-equal-frequency-of-x-and-y/)

## Problem

Count top-left anchored submatrices with equally many X and Y, and at least one X.

## Example

```text
input:  [["X", "Y", "."], ["Y", ".", "."]]
output: 3
```

## Approach

Keep **column tallies** and sweep each row with running totals.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
