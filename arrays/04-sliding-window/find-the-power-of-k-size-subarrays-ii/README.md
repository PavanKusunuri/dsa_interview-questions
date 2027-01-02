# Find the Power of K-Size Subarrays II

**Difficulty:** Medium · **Source:** [LeetCode 3255](https://leetcode.com/problems/find-the-power-of-k-size-subarrays-ii/)

## Problem

For each window of size `k`, its maximum if it is consecutive ascending (large input).

## Example

```text
input:  [1, 2, 3, 4, 3, 2, 5], 3
output: [3, 4, -1, -1, -1]
```

## Approach

A window qualifies when the **last `k - 1` neighbour steps are all +1**.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
