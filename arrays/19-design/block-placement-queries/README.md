# Block Placement Queries

**Difficulty:** Hard · **Source:** [LeetCode 3161](https://leetcode.com/problems/block-placement-queries/)

## Problem

Answer whether a block fits before `x` while obstacles are being added.

## Example

```text
input:  [[1, 2], [2, 3, 3], [2, 3, 1], [2, 2, 2]]
output: [false, true, true]
```

## Approach

Work **backwards**, removing obstacles: gaps only grow, so a Fenwick prefix maximum and union-find suffice.

## Complexity

- Time: O((q + L) log L)
- Space: O(L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
