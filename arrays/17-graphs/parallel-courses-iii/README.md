# Parallel Courses III

**Difficulty:** Hard · **Source:** [LeetCode 2050](https://leetcode.com/problems/parallel-courses-iii/)

## Problem

Shortest time to finish all courses when any number can run at once.

## Example

```text
input:  3, [[1, 3], [2, 3]], [3, 2, 5]
output: 8
```

## Approach

**Longest path in the DAG**, computed in topological order.

## Complexity

- Time: O(n + e)
- Space: O(n + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
