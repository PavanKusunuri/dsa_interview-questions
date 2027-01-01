# Valid Permutations for DI Sequence

**Difficulty:** Hard · **Source:** [LeetCode 903](https://leetcode.com/problems/valid-permutations-for-di-sequence/)

## Problem

Count permutations of `0..n` that follow the pattern of `D` (decrease) and `I` (increase), modulo 1e9+7.

## Example

```text
input:  "DID"
output: 5
```

## Approach

`dp[j]`: arrangements of the prefix whose last element has **relative rank** `j`. An `I` takes a running sum from below, a `D` from above.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
