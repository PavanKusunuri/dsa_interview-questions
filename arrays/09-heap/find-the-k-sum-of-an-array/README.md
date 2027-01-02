# Find the K-Sum of an Array

**Difficulty:** Hard · **Source:** [LeetCode 2386](https://leetcode.com/problems/find-the-k-sum-of-an-array/)

## Problem

The `k`-th largest sum over all subsequences.

## Example

```text
input:  [2, 4, -2], 5
output: 2
```

## Approach

Start from the sum of positives and subtract the **`k`-th smallest subset sum of absolute values**, generated with a heap.

## Complexity

- Time: O(n log n + k log k)
- Space: O(n + k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
