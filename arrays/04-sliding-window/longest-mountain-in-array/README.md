# Longest Mountain in Array

**Difficulty:** Medium · **Source:** [LeetCode 845](https://leetcode.com/problems/longest-mountain-in-array/)

## Problem

Length of the longest subarray that strictly rises and then strictly falls.

## Example

```text
input:  [2, 1, 4, 7, 3, 2, 5]
output: 5
```

## Approach

Track the lengths of the **current climb and descent**; a mountain needs both.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
