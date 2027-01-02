# Where Will the Ball Fall

**Difficulty:** Medium · **Source:** [LeetCode 1706](https://leetcode.com/problems/where-will-the-ball-fall/)

## Problem

Where does each ball dropped into a box of diagonal boards come out?

## Example

```text
input:  [[1, 1, 1, -1, -1], [1, 1, 1, -1, -1], [-1, -1, -1, 1, 1], [1, 1, 1, 1, -1], [-1, -1, -1, -1, -1]]
output: [1, -1, -1, -1, -1]
```

## Approach

A ball moves sideways only if the **neighbour's board points the same way**; otherwise it is stuck.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
