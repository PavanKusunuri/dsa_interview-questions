# Maximum Subarray

**Difficulty:** Medium · **Source:** [LeetCode 53](https://leetcode.com/problems/maximum-subarray/)

## Problem

Return the largest sum of any non-empty contiguous subarray.

## Example

```text
input:  [-2, 1, -3, 4, -1, 2, 1, -5, 4]
output: 6
```

## Approach

**Kadane:** the best subarray ending here either extends the previous one or starts fresh.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
