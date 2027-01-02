# Shortest Distance After Road Addition Queries I

**Difficulty:** Medium · **Source:** [LeetCode 3243](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/)

## Problem

Shortest path from first to last city after each new shortcut (small input).

## Example

```text
input:  5, [[2, 4], [0, 2], [0, 4]]
output: [3, 2, 1]
```

## Approach

Roads only go forward, so **one DP pass** over the cities recomputes all distances.

## Complexity

- Time: O(q (n + q))
- Space: O(n + q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
