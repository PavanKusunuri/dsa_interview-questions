# Sum of Perfect Square Ancestors

**Difficulty:** Hard · **Source:** [LeetCode 3715](https://leetcode.com/problems/sum-of-perfect-square-ancestors/)

## Problem

Count node-ancestor pairs whose product is a perfect square.

## Example

```text
input:  3, [[0, 1], [1, 2]], [2, 8, 2]
output: 3
```

## Approach

The product is a square iff both have the same **square-free part**: count those along the DFS path.

## Complexity

- Time: O(n sqrt(V))
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
