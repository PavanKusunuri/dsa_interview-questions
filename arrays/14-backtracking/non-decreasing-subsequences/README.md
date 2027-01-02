# Non-decreasing Subsequences

**Difficulty:** Medium · **Source:** [LeetCode 491](https://leetcode.com/problems/non-decreasing-subsequences/)

## Problem

All distinct non-decreasing subsequences of length at least two.

## Example

```text
input:  [4, 6, 7, 7]
output: [[4, 6], [4, 6, 7], [4, 6, 7, 7], [4, 7], [4, 7, 7], [6, 7], [6, 7, 7], [7, 7]]
```

## Approach

Backtrack in index order; at each depth use a set so the **same value is not picked twice** there.

## Complexity

- Time: O(n * 2^n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
