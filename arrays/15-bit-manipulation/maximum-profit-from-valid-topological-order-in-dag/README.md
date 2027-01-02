# Maximum Profit from Valid Topological Order in DAG

**Difficulty:** Hard · **Source:** [LeetCode 3530](https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/)

## Problem

Best score-times-position total over all topological orders.

## Example

```text
input:  2, [[0, 1]], [2, 3]
output: 8
```

## Approach

**Bitmask DP** over the set of processed nodes; a node is added once its prerequisites are inside.

## Complexity

- Time: O(n 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
