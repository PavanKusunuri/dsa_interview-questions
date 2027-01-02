# Escape the Spreading Fire

**Difficulty:** Hard · **Source:** [LeetCode 2258](https://leetcode.com/problems/escape-the-spreading-fire/)

## Problem

Longest wait before leaving that still lets you outrun the fire.

## Example

```text
input:  [[0, 2, 0, 0, 0, 0, 0], [0, 0, 0, 2, 2, 1, 0], [0, 2, 0, 0, 1, 2, 0], [0, 0, 2, 2, 2, 0, 2], [0, 0, 0, 0, 0, 0, 0]]
output: 3
```

## Approach

Compute **when fire reaches each cell**, then binary search the waiting time with a BFS.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
