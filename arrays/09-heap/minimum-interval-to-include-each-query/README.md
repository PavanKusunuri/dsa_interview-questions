# Minimum Interval to Include Each Query

**Difficulty:** Hard · **Source:** [LeetCode 1851](https://leetcode.com/problems/minimum-interval-to-include-each-query/)

## Problem

For each query, the size of the smallest interval containing it, or -1.

## Example

```text
input:  [[1, 4], [2, 4], [3, 6], [4, 4]], [2, 3, 4, 5]
output: [3, 3, 1, 4]
```

## Approach

Answer **queries in sorted order**, pushing intervals that have started into a heap by size and dropping ended ones.

## Complexity

- Time: O((n + q) log(n + q))
- Space: O(n + q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
