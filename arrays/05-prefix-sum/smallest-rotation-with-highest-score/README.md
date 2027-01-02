# Smallest Rotation with Highest Score

**Difficulty:** Hard · **Source:** [LeetCode 798](https://leetcode.com/problems/smallest-rotation-with-highest-score/)

## Problem

Rotation that maximises the number of values not exceeding their index.

## Example

```text
input:  [2, 3, 1, 4, 0]
output: 3
```

## Approach

Each rotation moves all indices down by one; record **which rotation loses each element's point** in a difference array.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
