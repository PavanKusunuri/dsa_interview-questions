# Find Weighted Median Node in Tree

**Difficulty:** Hard · **Source:** [LeetCode 3585](https://leetcode.com/problems/find-weighted-median-node-in-tree/)

## Problem

The node where each tree path reaches half its total weight.

## Example

```text
input:  2, [[0, 1, 7]], [[1, 0], [0, 1]]
output: [0, 1]
```

## Approach

**Binary-lifting LCA** with distances, then jump along whichever side holds the halfway point.

## Complexity

- Time: O((n + q) log n)
- Space: O(n log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
