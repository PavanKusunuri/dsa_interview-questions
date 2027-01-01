# Binary Tree Paths

**Difficulty:** Easy · **Source:** [LeetCode 257](https://leetcode.com/problems/binary-tree-paths/)

## Problem

Return every root-to-leaf path as a `a->b->c` string.

## Example

```text
input:  [1, 2, 3, null, 5]
output: ["1->2->5", "1->3"]
```

## Approach

DFS carrying the path so far; record it at leaves. In the level-order array used here, children are assigned in order to non-null nodes.

## Complexity

- Time: O(n * h)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
