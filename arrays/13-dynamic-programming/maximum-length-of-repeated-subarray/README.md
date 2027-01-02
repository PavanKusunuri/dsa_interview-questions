# Maximum Length of Repeated Subarray

**Difficulty:** Medium · **Source:** [LeetCode 718](https://leetcode.com/problems/maximum-length-of-repeated-subarray/)

## Problem

Length of the longest subarray common to both arrays.

## Example

```text
input:  [1, 2, 3, 2, 1], [3, 2, 1, 4, 7]
output: 3
```

## Approach

DP of **matching run lengths**, one row at a time, iterating backwards.

## Complexity

- Time: O(n m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
