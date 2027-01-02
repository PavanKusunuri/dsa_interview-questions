# 3Sum

**Difficulty:** Medium · **Source:** [LeetCode 15](https://leetcode.com/problems/3sum/)

## Problem

Return every distinct triplet of values that sums to zero.

## Example

```text
input:  [-1, 0, 1, 2, -1, -4]
output: [[-1, -1, 2], [-1, 0, 1]]
```

## Approach

Sort, fix the first number, then close two pointers on the rest. **Skip repeated values** so no triplet is produced twice.

## Complexity

- Time: O(n^2)
- Space: O(1) besides sorting and output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
