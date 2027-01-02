# Path Existence Queries in a Graph I

**Difficulty:** Medium · **Source:** [LeetCode 3532](https://leetcode.com/problems/path-existence-queries-in-a-graph-i/)

## Problem

Are two nodes connected when close values are linked (sorted input)?

## Example

```text
input:  2, [1, 3], 1, [[0, 0], [0, 1]]
output: [true, false]
```

## Approach

A **gap larger than `maxDiff`** starts a new component.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
