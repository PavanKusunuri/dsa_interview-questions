# Find the Median of the Uniqueness Array

**Difficulty:** Hard · **Source:** [LeetCode 3134](https://leetcode.com/problems/find-the-median-of-the-uniqueness-array/)

## Problem

Median number of distinct elements over all subarrays.

## Example

```text
input:  [1, 2, 3]
output: 1
```

## Approach

**Binary search the median**, counting subarrays with at most `d` distinct values by sliding window.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
