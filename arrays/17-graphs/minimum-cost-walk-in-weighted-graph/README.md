# Minimum Cost Walk in Weighted Graph

**Difficulty:** Hard · **Source:** [LeetCode 3108](https://leetcode.com/problems/minimum-cost-walk-in-weighted-graph/)

## Problem

Smallest AND of edge weights over any walk between two vertices.

## Example

```text
input:  5, [[0, 1, 7], [1, 3, 7], [1, 2, 1]], [[0, 3], [3, 4]]
output: [1, -1]
```

## Approach

A walk may reuse edges, so the answer is the **AND of the whole component**.

## Complexity

- Time: O(n + (e + q) a(n))
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
