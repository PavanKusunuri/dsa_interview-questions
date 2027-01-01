# Task Scheduler

**Difficulty:** Medium · **Source:** [LeetCode 621](https://leetcode.com/problems/task-scheduler/)

## Problem

Each task takes one unit; equal tasks need `n` units between them. Find the minimum total time.

## Example

```text
input:  ["A", "A", "A", "B", "B", "B"], 2
output: 8
```

## Approach

The most frequent task defines `(max - 1)` blocks of size `n + 1`, plus one slot for each task tied for the maximum. If there are many other tasks, the answer is just the number of tasks.

## Complexity

- Time: O(m)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
