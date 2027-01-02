# Minimum Operations to Equalize Subarrays

**Difficulty:** Hard · **Source:** [LeetCode 3762](https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/)

## Problem

Fewest `±k` steps to equalise each queried subarray.

## Example

```text
input:  [1, 4, 7], 3, [[0, 1], [0, 2]]
output: [1, 2]
```

## Approach

All remainders mod `k` must match; move to the **median**, found with its smaller-side sum in a wavelet tree.

## Complexity

- Time: O((n + q) log n)
- Space: O(n log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
