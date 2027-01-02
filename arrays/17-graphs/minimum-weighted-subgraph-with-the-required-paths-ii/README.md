# Minimum Weighted Subgraph With the Required Paths II

**Difficulty:** Hard · **Source:** [LeetCode 3553](https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/)

## Problem

Lightest subtree joining two sources to a destination, per query.

## Example

```text
input:  [[0, 1, 2], [1, 2, 3], [1, 3, 5], [1, 4, 4], [2, 5, 6]], [[2, 3, 4], [0, 2, 5]]
output: [12, 11]
```

## Approach

It is **half the sum of the three pairwise distances**, found with binary-lifting LCA.

## Complexity

- Time: O((n + q) log n)
- Space: O(n log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
