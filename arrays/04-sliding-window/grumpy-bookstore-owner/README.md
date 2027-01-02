# Grumpy Bookstore Owner

**Difficulty:** Medium · **Source:** [LeetCode 1052](https://leetcode.com/problems/grumpy-bookstore-owner/)

## Problem

Most satisfied customers if the owner can stay calm for one window of `minutes`.

## Example

```text
input:  [1, 0, 1, 2, 1, 1, 7, 5], [0, 1, 0, 1, 0, 1, 0, 1], 3
output: 16
```

## Approach

Count those already happy, then **slide a window** to find the most customers it can win back.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
