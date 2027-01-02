# Max Dot Product of Two Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 1458](https://leetcode.com/problems/max-dot-product-of-two-subsequences/)

## Problem

Largest dot product of equal-length non-empty subsequences.

## Example

```text
input:  [2, 1, -2, 5], [3, 0, -6]
output: 18
```

## Approach

LCS-style DP: at each pair **start fresh, extend, or skip** one side.

## Complexity

- Time: O(nm)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
