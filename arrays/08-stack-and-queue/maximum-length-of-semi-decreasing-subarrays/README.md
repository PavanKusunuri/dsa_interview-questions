# Maximum Length of Semi-Decreasing Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 2863](https://leetcode.com/problems/maximum-length-of-semi-decreasing-subarrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the length of the longest subarray whose first element is strictly greater than its last.

## Example

```text
input:  [7, 6, 5, 4, 3, 2, 1, 6, 10, 11]
output: 8
```

## Approach

Visit values **from largest to smallest**, keeping the leftmost index of strictly larger values.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
