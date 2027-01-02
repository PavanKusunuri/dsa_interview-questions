# Count Complete Subarrays in an Array

**Difficulty:** Medium · **Source:** [LeetCode 2799](https://leetcode.com/problems/count-complete-subarrays-in-an-array/)

## Problem

Count subarrays containing every distinct value of the array.

## Example

```text
input:  [1, 3, 1, 2, 2]
output: 4
```

## Approach

**Sliding window**: all starts left of the shrunken window qualify.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
