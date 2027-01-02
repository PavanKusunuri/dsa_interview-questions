# Maximum Subgraph Score in a Tree

**Difficulty:** Hard · **Source:** [LeetCode 3772](https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/)

## Problem

Best good-minus-bad score of a connected subgraph through each node.

## Example

```text
input:  3, [[0, 1], [1, 2]], [1, 0, 1]
output: [1, 1, 1]
```

## Approach

**Rerooting DP**: gather positive gains from below, then pass the parent's gain down.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
