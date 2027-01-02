# Minimum Partition Score

**Difficulty:** Hard · **Source:** [LeetCode 3826](https://leetcode.com/problems/minimum-partition-score/)

## Problem

Cheapest split into `k` parts where a part costs `s(s+1)/2`.

## Example

```text
input:  [5, 1, 2, 1], 2
output: 25
```

## Approach

The cost is convex, so **Knuth's optimisation** bounds each best cut by its neighbours.

## Complexity

- Time: O(n(n + k))
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
