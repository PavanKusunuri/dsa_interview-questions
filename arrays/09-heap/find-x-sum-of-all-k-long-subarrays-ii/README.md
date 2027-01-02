# Find X-Sum of All K-Long Subarrays II

**Difficulty:** Hard · **Source:** [LeetCode 3321](https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-ii/)

## Problem

Sum of the `x` most frequent values in each window (large input).

## Example

```text
input:  [1, 1, 2, 2, 3, 4, 2, 3], 6, 2
output: [6, 10, 12]
```

## Approach

Keep the top `x` in one heap and the rest in another, with **lazy deletion** of stale entries.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
