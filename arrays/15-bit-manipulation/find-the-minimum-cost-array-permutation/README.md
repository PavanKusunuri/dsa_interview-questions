# Find the Minimum Cost Array Permutation

**Difficulty:** Hard · **Source:** [LeetCode 3149](https://leetcode.com/problems/find-the-minimum-cost-array-permutation/)

## Problem

Lexicographically smallest permutation with the minimum cyclic score.

## Example

```text
input:  [1, 0, 2]
output: [0, 1, 2]
```

## Approach

The score is rotation-invariant, so **start at 0**; bitmask DP, then rebuild picking the smallest next.

## Complexity

- Time: O(2^n * n^2)
- Space: O(2^n * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
