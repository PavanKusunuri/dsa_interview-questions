# Find Array Given Subset Sums

**Difficulty:** Hard · **Source:** [LeetCode 1982](https://leetcode.com/problems/find-array-given-subset-sums/)

## Problem

Recover an array from the sums of all its subsets.

## Example

```text
input:  3, [-3, -2, -1, 0, 0, 1, 2, 3]
output: [1, 2, -3]
```

## Approach

The two smallest sums differ by one element's absolute value. **Split the sums into those with and without it**; the half containing 0 tells its sign.

## Complexity

- Time: O(n 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
