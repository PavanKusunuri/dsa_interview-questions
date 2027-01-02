# Find X-Sum of All K-Long Subarrays I

**Difficulty:** Easy · **Source:** [LeetCode 3318](https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/)

## Problem

Sum of the `x` most frequent values in each window (small input).

## Example

```text
input:  [1, 1, 2, 2, 3, 4, 2, 3], 6, 2
output: [6, 10, 12]
```

## Approach

**Recount each window** and sort by frequency, then value.

## Complexity

- Time: O(n k log k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
