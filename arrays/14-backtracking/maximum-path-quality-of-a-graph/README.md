# Maximum Path Quality of a Graph

**Difficulty:** Hard · **Source:** [LeetCode 2065](https://leetcode.com/problems/maximum-path-quality-of-a-graph/)

## Problem

Most valuable round trip from node 0 within a time limit.

## Example

```text
input:  [0, 32, 10, 43], [[0, 1, 10], [1, 2, 15], [0, 3, 10]], 49
output: 75
```

## Approach

Degrees are at most 4 and a trip has at most 10 edges: **plain DFS** over all walks.

## Complexity

- Time: O(n + e + 4^10)
- Space: O(n + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
