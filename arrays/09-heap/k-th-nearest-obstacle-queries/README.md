# K-th Nearest Obstacle Queries

**Difficulty:** Medium · **Source:** [LeetCode 3275](https://leetcode.com/problems/k-th-nearest-obstacle-queries/)

## Problem

The `k`-th smallest obstacle distance after each insertion.

## Example

```text
input:  [[1, 2], [3, 4], [2, 3], [-3, 0]], 2
output: [-1, 7, 5, 3]
```

## Approach

A **max-heap of the `k` closest** distances.

## Complexity

- Time: O(q log k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
