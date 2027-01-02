# Number of Nodes With Value One

**Difficulty:** Medium · **Source:** [LeetCode 2445](https://leetcode.com/problems/number-of-nodes-with-value-one/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A complete binary tree has nodes `1..n`, all zero. Each query flips a whole subtree. Count nodes that end up one.

## Example

```text
input:  5, [1, 2, 5]
output: 3
```

## Approach

Record flips per node and **push parity down** from parents, which come first.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
