# Distinct Subsequences II

**Difficulty:** Hard · **Source:** [LeetCode 940](https://leetcode.com/problems/distinct-subsequences-ii/)

## Problem

Count the distinct non-empty subsequences of `s`, modulo 1e9+7.

## Example

```text
input:  "abc"
output: 7
```

## Approach

Let `ends[c]` be the number of distinct subsequences ending in `c`. Reading `c`, every existing subsequence can be extended by it, plus `"c"` alone. **Overwriting** `ends[c]` (not adding) removes duplicates.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
