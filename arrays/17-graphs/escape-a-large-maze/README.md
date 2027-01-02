# Escape a Large Maze

**Difficulty:** Hard · **Source:** [LeetCode 1036](https://leetcode.com/problems/escape-a-large-maze/)

## Problem

On a million-by-million grid with at most 200 blocked cells, is the target reachable?

## Example

```text
input:  [[0, 1], [1, 0]], [0, 0], [0, 2]
output: false
```

## Approach

200 blocks can enclose at most about **20,000 cells**. Search from both ends: escaping that many (or meeting) means no enclosure.

## Complexity

- Time: O(b^2)
- Space: O(b^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
