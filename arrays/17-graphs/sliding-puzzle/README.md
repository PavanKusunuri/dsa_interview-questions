# Sliding Puzzle

**Difficulty:** Hard · **Source:** [LeetCode 773](https://leetcode.com/problems/sliding-puzzle/)

## Problem

Fewest slides to solve a 2x3 sliding puzzle.

## Example

```text
input:  [[1, 2, 3], [4, 0, 5]]
output: 1
```

## Approach

**BFS over board strings**; only 720 states exist.

## Complexity

- Time: O(6!)
- Space: O(6!)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
