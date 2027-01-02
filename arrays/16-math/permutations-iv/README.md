# Permutations IV

**Difficulty:** Hard · **Source:** [LeetCode 3470](https://leetcode.com/problems/permutations-iv/)

## Problem

The `k`-th permutation in order where parities alternate.

## Example

```text
input:  4, 6
output: [3, 4, 1, 2]
```

## Approach

Choose position by position; each choice accounts for **(odds left)! × (evens left)!** permutations.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
