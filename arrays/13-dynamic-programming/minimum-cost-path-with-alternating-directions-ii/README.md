# Minimum Cost Path with Alternating Directions II

**Difficulty:** Medium · **Source:** [LeetCode 3603](https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/)

## Problem

Cheapest grid path that alternates moving and waiting.

## Example

```text
input:  1, 2, [[1, 2]]
output: 3
```

## Approach

Grid DP: pay **entry plus waiting** in every cell, except waiting at the two ends.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
