# Identify the Largest Outlier in an Array

**Difficulty:** Medium · **Source:** [LeetCode 3371](https://leetcode.com/problems/identify-the-largest-outlier-in-an-array/)

## Problem

Largest element that can be the outlier beside the special numbers and their sum.

## Example

```text
input:  [2, 3, 5, 10]
output: 10
```

## Approach

If `s` is the sum element, the outlier is **`total - 2s`**; check that it exists.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
