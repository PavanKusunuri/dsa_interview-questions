# Count Connected Subgraphs with Even Node Sum

**Difficulty:** Hard · **Source:** [LeetCode 3910](https://leetcode.com/problems/count-connected-subgraphs-with-even-node-sum/)

## Problem

Count connected node subsets with an even value sum.

## Example

```text
input:  [1, 0, 1], [[0, 1], [1, 2]]
output: 2
```

## Approach

A subset is connected if removing **some node leaves a connected set** it touches.

## Complexity

- Time: O(2^n n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
