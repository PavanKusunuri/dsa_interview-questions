# Minimum Edge Weight Equilibrium Queries in a Tree

**Difficulty:** Hard · **Source:** [LeetCode 2846](https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/)

## Problem

Fewest edge changes to make every weight on a tree path equal.

## Example

```text
input:  7, [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 2], [4, 5, 2], [5, 6, 2]], [[0, 3], [3, 6], [2, 6], [0, 6]]
output: [0, 0, 1, 3]
```

## Approach

Keep **weight counts from the root** and find the lowest common ancestor by binary lifting.

## Complexity

- Time: O((n + q) (log n + 26))
- Space: O(n (log n + 26))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
