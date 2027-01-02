# Kth Largest Element in an Array

**Difficulty:** Medium · **Source:** [LeetCode 215](https://leetcode.com/problems/kth-largest-element-in-an-array/)

## Problem

Find the `k`-th largest value.

## Example

```text
input:  [3, 2, 1, 5, 6, 4], 2
output: 5
```

## Approach

Keep a **min-heap of size `k`**; its top is the answer.

## Complexity

- Time: O(n log k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
