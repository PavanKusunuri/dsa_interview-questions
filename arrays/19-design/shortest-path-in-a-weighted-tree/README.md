# Shortest Path in a Weighted Tree

**Difficulty:** Hard · **Source:** [LeetCode 3515](https://leetcode.com/problems/shortest-path-in-a-weighted-tree/)

## Problem

Root-to-node distances in a tree while edge weights change.

## Example

```text
input:  2, [[1, 2, 7]], [[2, 2], [1, 1, 2, 4], [2, 2]]
output: [7, 4]
```

## Approach

**Euler tour plus Fenwick tree**: changing an edge shifts every distance in the child's subtree.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
