# Separate Squares II

**Difficulty:** Hard · **Source:** [LeetCode 3454](https://leetcode.com/problems/separate-squares-ii/)

## Problem

Height of the horizontal line splitting the union area of squares in half.

## Example

```text
input:  [[0, 0, 1], [2, 2, 1]]
output: 1.0
```

## Approach

Sweep `y` with a **segment tree of covered width**, record each strip, then find the strip holding half.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
