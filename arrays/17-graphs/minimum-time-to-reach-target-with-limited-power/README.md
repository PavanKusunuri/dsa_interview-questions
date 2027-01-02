# Minimum Time to Reach Target With Limited Power

**Difficulty:** Hard · **Source:** [LeetCode 3977](https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/)

## Problem

Fastest route under a power budget, keeping the most power.

## Example

```text
input:  5, [[0, 1, 1], [1, 4, 1], [0, 2, 1], [2, 3, 1], [3, 4, 1]], 4, [2, 3, 1, 1, 1], 0, 4
output: [3, 0]
```

## Approach

**Dijkstra by (time, most power)**; revisit a node only with more power than before.

## Complexity

- Time: O(mP log)
- Space: O(mP)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
