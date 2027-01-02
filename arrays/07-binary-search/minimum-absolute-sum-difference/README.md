# Minimum Absolute Sum Difference

**Difficulty:** Medium · **Source:** [LeetCode 1818](https://leetcode.com/problems/minimum-absolute-sum-difference/)

## Problem

Replace one element of the first array to minimise the total absolute difference.

## Example

```text
input:  [1, 7, 5], [2, 3, 5]
output: 3
```

## Approach

For each position **binary search the closest available value** and keep the biggest saving.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
