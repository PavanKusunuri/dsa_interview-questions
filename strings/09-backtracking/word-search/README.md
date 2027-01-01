# Word Search

**Difficulty:** Medium · **Source:** [LeetCode 79](https://leetcode.com/problems/word-search/)

## Problem

Can the word be traced in a grid through adjacent cells, using each cell once?

## Example

```text
input:  [["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCCED"
output: true
```

## Approach

DFS from every cell. Mark the current cell as used while exploring its neighbours, then restore it (backtracking).

## Complexity

- Time: O(m * n * 3^L)
- Space: O(L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
