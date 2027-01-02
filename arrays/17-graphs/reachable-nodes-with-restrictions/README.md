# Reachable Nodes With Restrictions

**Difficulty:** Medium · **Source:** [LeetCode 2368](https://leetcode.com/problems/reachable-nodes-with-restrictions/)

## Problem

Nodes reachable from the root without entering restricted ones.

## Example

```text
input:  7, [[0, 1], [1, 2], [3, 1], [4, 0], [0, 5], [5, 6]], [4, 5]
output: 4
```

## Approach

**DFS**, treating restricted nodes as already visited.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
