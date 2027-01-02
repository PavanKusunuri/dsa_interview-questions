# Maximum Points Tourist Can Earn

**Difficulty:** Medium · **Source:** [LeetCode 3332](https://leetcode.com/problems/maximum-points-tourist-can-earn/)

## Problem

Most points over `k` days of staying or travelling between cities.

## Example

```text
input:  2, 1, [[2, 3]], [[0, 2], [1, 0]]
output: 3
```

## Approach

DP by day over the **current city**: stay, or arrive from any other city.

## Complexity

- Time: O(k n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
