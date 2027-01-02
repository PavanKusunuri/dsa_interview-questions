# Path Existence Queries in a Graph II

**Difficulty:** Hard · **Source:** [LeetCode 3534](https://leetcode.com/problems/path-existence-queries-in-a-graph-ii/)

## Problem

Fewest hops between nodes linked by close values.

## Example

```text
input:  5, [1, 8, 3, 4, 2], 3, [[0, 3], [2, 4]]
output: [1, 1]
```

## Approach

Sort by value; **binary lifting** over the furthest node reachable in one hop.

## Complexity

- Time: O((n + q) log n)
- Space: O(n log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
