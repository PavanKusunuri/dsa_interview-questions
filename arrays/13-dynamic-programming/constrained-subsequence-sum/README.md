# Constrained Subsequence Sum

**Difficulty:** Hard · **Source:** [LeetCode 1425](https://leetcode.com/problems/constrained-subsequence-sum/)

## Problem

Largest subsequence sum where chosen indices are at most `k` apart.

## Example

```text
input:  [10, 2, -10, 5, 20], 2
output: 37
```

## Approach

DP with a **monotonic deque** holding the best previous totals within reach.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
