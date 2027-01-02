# Check If Array Pairs Are Divisible by k

**Difficulty:** Medium · **Source:** [LeetCode 1497](https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/)

## Problem

Can the array be paired up so every pair sum is divisible by `k`?

## Example

```text
input:  [1, 2, 3, 4, 5, 10, 6, 7, 8, 9], 5
output: true
```

## Approach

Count **remainders**: remainder `r` must be matched by `k - r`, and remainder 0 must be even.

## Complexity

- Time: O(n + k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
