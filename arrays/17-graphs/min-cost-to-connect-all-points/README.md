# Min Cost to Connect All Points

**Difficulty:** Medium · **Source:** [LeetCode 1584](https://leetcode.com/problems/min-cost-to-connect-all-points/)

## Problem

Minimum total Manhattan length to connect all points.

## Example

```text
input:  [[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]
output: 20
```

## Approach

**Prim's algorithm** on the complete graph, with an array of cheapest connection costs.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
