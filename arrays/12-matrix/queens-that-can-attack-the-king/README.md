# Queens That Can Attack the King

**Difficulty:** Medium · **Source:** [LeetCode 1222](https://leetcode.com/problems/queens-that-can-attack-the-king/)

## Problem

Which queens can attack the king directly?

## Example

```text
input:  [[0, 1], [1, 0], [4, 0], [0, 4], [3, 3], [2, 4]], [0, 0]
output: [[0, 1], [1, 0], [3, 3]]
```

## Approach

**Walk outward from the king** in all eight directions and stop at the first queen.

## Complexity

- Time: O(1)
- Space: O(q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
