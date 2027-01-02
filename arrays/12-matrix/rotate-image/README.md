# Rotate Image

**Difficulty:** Medium · **Source:** [LeetCode 48](https://leetcode.com/problems/rotate-image/)

## Problem

Rotate a square matrix 90 degrees clockwise, in place.

## Example

```text
input:      [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
after call: [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
```

## Approach

**Reverse the rows, then transpose.**

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
