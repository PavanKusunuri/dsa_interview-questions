# Contiguous Array

**Difficulty:** Medium · **Source:** [LeetCode 525](https://leetcode.com/problems/contiguous-array/)

## Problem

Longest subarray with as many zeroes as ones.

## Example

```text
input:  [0, 1]
output: 2
```

## Approach

Count 0 as -1; equal numbers means the **running balance repeats**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
