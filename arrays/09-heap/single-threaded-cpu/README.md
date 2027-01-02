# Single-Threaded CPU

**Difficulty:** Medium · **Source:** [LeetCode 1834](https://leetcode.com/problems/single-threaded-cpu/)

## Problem

Order in which a single CPU runs tasks, always choosing the shortest available one.

## Example

```text
input:  [[1, 2], [2, 4], [3, 2], [4, 1]]
output: [0, 2, 3, 1]
```

## Approach

Sort by arrival and simulate with a **heap of (duration, index)**, jumping ahead when idle.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
