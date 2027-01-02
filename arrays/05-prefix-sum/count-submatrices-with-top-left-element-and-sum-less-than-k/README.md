# Count Submatrices with Top-Left Element and Sum Less Than k

**Difficulty:** Medium · **Source:** [LeetCode 3070](https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/)

## Problem

Count top-left anchored submatrices with a sum of at most `k`.

## Example

```text
input:  [[7, 6, 3], [6, 6, 1]], 18
output: 4
```

## Approach

Keep **column sums** and sweep each row with a running total.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
