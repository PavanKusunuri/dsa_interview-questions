# Find the Maximum Length of Valid Subsequence II

**Difficulty:** Medium · **Source:** [LeetCode 3202](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-ii/)

## Problem

Longest subsequence whose adjacent sums are equal modulo `k`.

## Example

```text
input:  [1, 2, 3, 4, 5], 2
output: 5
```

## Approach

The remainders **alternate**: for each target sum, extend from the partner remainder.

## Complexity

- Time: O(nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
