# Partition Array Into Two Arrays to Minimize Sum Difference

**Difficulty:** Hard · **Source:** [LeetCode 2035](https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/)

## Problem

Split `2n` numbers into two halves of size `n` with the closest sums.

## Example

```text
input:  [3, 9, 7, 3]
output: 2
```

## Approach

**Meet in the middle:** group subset sums of each half by size, and binary search the complement.

## Complexity

- Time: O(2^n n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
