# Minimize the Maximum Waiting Time at Synchronized Traffic Lights

**Difficulty:** Medium · **Source:** [LeetCode 4025](https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/)

## Problem

Smallest worst wait when cars pick among synchronised lights.

## Example

```text
input:  8, [2, 3], [2, 5, 8, 11]
output: 5
```

## Approach

Only the **longest green** matters; each car then waits at most for the next cycle.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
