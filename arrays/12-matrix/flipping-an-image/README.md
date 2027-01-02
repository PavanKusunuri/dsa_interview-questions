# Flipping an Image

**Difficulty:** Easy · **Source:** [LeetCode 832](https://leetcode.com/problems/flipping-an-image/)

## Problem

Mirror each row and invert the bits.

## Example

```text
input:  [[1, 1, 0], [1, 0, 1], [0, 0, 0]]
output: [[1, 0, 0], [0, 1, 0], [1, 1, 1]]
```

## Approach

**Reverse each row** and flip every bit with XOR.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
