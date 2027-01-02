# Divide an Array Into Subarrays With Minimum Cost II

**Difficulty:** Hard · **Source:** [LeetCode 3013](https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/)

## Problem

Cheapest split into `k` parts with later starts inside a window of width `dist`.

## Example

```text
input:  [1, 3, 2, 6, 4, 2], 3, 3
output: 5
```

## Approach

Slide the window, summing its **`k - 1` smallest** values with Fenwick trees over value ranks.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
