# Lexicographically Smallest Negated Permutation that Sums to Target

**Difficulty:** Medium · **Source:** [LeetCode 3752](https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/)

## Problem

Smallest signed permutation of `1..n` with a given sum.

## Example

```text
input:  3, 0
output: [-3, 1, 2]
```

## Approach

**Negate greedily from the largest** number, then sort.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
