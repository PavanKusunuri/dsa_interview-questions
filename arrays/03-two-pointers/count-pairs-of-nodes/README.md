# Count Pairs Of Nodes

**Difficulty:** Hard · **Source:** [LeetCode 1782](https://leetcode.com/problems/count-pairs-of-nodes/)

## Problem

For each query, count node pairs touched by more than that many edges.

## Example

```text
input:  4, [[1, 2], [2, 4], [1, 3], [2, 3], [2, 1]], [2, 3]
output: [6, 5]
```

## Approach

Count pairs whose **degree sum** is large with two pointers, then fix the pairs that share edges and were counted twice.

## Complexity

- Time: O(q (n + e) + n log n)
- Space: O(n + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
