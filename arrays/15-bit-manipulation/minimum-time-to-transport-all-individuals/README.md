# Minimum Time to Transport All Individuals

**Difficulty:** Hard · **Source:** [LeetCode 3594](https://leetcode.com/problems/minimum-time-to-transport-all-individuals/)

## Problem

Fastest river crossing when speed depends on a rotating stage.

## Example

```text
input:  1, 1, 2, [5], [1.0, 1.3]
output: 5.0
```

## Approach

**Dijkstra over (people left, stage, boat side)**.

## Complexity

- Time: O(2^n m C(n, k) log)
- Space: O(2^n m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
