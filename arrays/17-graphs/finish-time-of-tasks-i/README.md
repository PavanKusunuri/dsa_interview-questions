# Finish Time of Tasks I

**Difficulty:** Medium · **Source:** [LeetCode 3965](https://leetcode.com/problems/finish-time-of-tasks-i/)

## Problem

Finish time of a project tree with a spread penalty.

## Example

```text
input:  3, [[0, 1], [1, 2]], [9, 5, 3]
output: 17
```

## Approach

**Post-order**: combine the earliest and latest child finish times.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
