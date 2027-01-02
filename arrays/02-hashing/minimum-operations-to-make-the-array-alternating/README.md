# Minimum Operations to Make the Array Alternating

**Difficulty:** Medium · **Source:** [LeetCode 2170](https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/)

## Problem

Fewest changes to make the array alternate between two values.

## Example

```text
input:  [3, 1, 3, 2, 4, 3]
output: 3
```

## Approach

Take the **two most common values of each parity** and pick different ones.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
