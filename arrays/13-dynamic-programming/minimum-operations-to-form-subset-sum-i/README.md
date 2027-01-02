# Minimum Operations to Form Subset Sum I

**Difficulty:** Medium · **Source:** [LeetCode 4040](https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/)

## Problem

Fewest doublings or halvings so a subset reaches the sum (multiply first).

## Example

```text
input:  [5, 6, 10], 4
output: 3
```

## Approach

Mixing is pointless here: each element is doubled `a` times or halved `b` times; then **knapsack**.

## Complexity

- Time: O(n * S * log)
- Space: O(S)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
