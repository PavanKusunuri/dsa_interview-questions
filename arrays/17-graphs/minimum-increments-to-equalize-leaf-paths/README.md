# Minimum Increments to Equalize Leaf Paths

**Difficulty:** Medium · **Source:** [LeetCode 3593](https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/)

## Problem

Fewest node increases that make every root-to-leaf total equal.

## Example

```text
input:  3, [[0, 1], [0, 2]], [2, 1, 3]
output: 1
```

## Approach

Bottom-up, each node **raises every child below the best child**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
