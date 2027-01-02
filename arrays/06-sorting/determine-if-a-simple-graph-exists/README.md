# Determine if a Simple Graph Exists

**Difficulty:** Medium · **Source:** [LeetCode 3656](https://leetcode.com/problems/determine-if-a-simple-graph-exists/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Is there a simple undirected graph with exactly these vertex degrees?

## Example

```text
input:  [3, 1, 2, 2]
output: true
```

## Approach

**Erdős–Gallai**: the sum is even and, in descending order, every top group can be satisfied.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
