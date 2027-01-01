# Evaluate Division

**Difficulty:** Medium · **Source:** [LeetCode 399](https://leetcode.com/problems/evaluate-division/)

## Problem

Given ratios such as `a / b = 2.0`, answer further ratio queries, or -1.0 if unknown.

## Example

```text
input:  [["a", "b"], ["b", "c"]], [2.0, 3.0], [["a", "c"], ["b", "a"], ["a", "e"], ["a", "a"], ["x", "x"]]
output: [6.0, 0.5, -1.0, 1.0, -1.0]
```

## Approach

A weighted graph: edge `a -> b` with weight `k`, and `b -> a` with `1/k`. A query is the product of weights along any path; find one with DFS.

## Complexity

- Time: O(q * (V + E))
- Space: O(V + E)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
