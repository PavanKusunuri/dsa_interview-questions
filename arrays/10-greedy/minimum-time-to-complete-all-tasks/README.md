# Minimum Time to Complete All Tasks

**Difficulty:** Hard · **Source:** [LeetCode 2589](https://leetcode.com/problems/minimum-time-to-complete-all-tasks/)

## Problem

Least running time for a computer that can run any tasks in parallel.

## Example

```text
input:  [[2, 3, 1], [4, 5, 1], [1, 5, 2]]
output: 2
```

## Approach

Handle tasks **by end time**, and turn on the latest free seconds still needed.

## Complexity

- Time: O(n log n + n * T)
- Space: O(T)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
