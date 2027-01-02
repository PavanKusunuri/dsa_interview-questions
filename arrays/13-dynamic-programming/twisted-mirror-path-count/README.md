# Twisted Mirror Path Count

**Difficulty:** Medium · **Source:** [LeetCode 3665](https://leetcode.com/problems/twisted-mirror-path-count/)

## Problem

Count right/down paths where mirrors turn the robot.

## Example

```text
input:  [[0, 1, 0], [0, 0, 1], [1, 0, 0]]
output: 5
```

## Approach

DP with the **direction of entry** as state: a mirror only lets you leave by the other direction.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
