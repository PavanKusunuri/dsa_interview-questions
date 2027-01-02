# Defuse the Bomb

**Difficulty:** Easy · **Source:** [LeetCode 1652](https://leetcode.com/problems/defuse-the-bomb/)

## Problem

Replace each element of a circular code by the sum of the next or previous `k`.

## Example

```text
input:  [5, 7, 1, 4], 3
output: [12, 10, 16, 13]
```

## Approach

**Slide a window** of size `|k|` around the circle.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
