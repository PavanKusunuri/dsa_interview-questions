# Squares of a Sorted Array

**Difficulty:** Easy · **Source:** [LeetCode 977](https://leetcode.com/problems/squares-of-a-sorted-array/)

## Problem

Return the squares of a sorted array, sorted.

## Example

```text
input:  [-4, -1, 0, 3, 10]
output: [0, 1, 9, 16, 100]
```

## Approach

The largest square is at one of the **two ends**, so fill the result from the back.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
