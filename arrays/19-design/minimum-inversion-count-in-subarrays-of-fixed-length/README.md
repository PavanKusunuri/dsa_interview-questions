# Minimum Inversion Count in Subarrays of Fixed Length

**Difficulty:** Hard · **Source:** [LeetCode 3768](https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/)

## Problem

Fewest inversions in any window of length `k`.

## Example

```text
input:  [3, 1, 2, 5, 4], 3
output: 0
```

## Approach

Slide the window with a **Fenwick tree** of values, updating the inversion count at both ends.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
