# Minimum Operations to Remove Adjacent Ones in Matrix

**Difficulty:** Hard · **Source:** [LeetCode 2123](https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

One operation flips a `1` to `0`. Return the fewest operations so no two `1`s are adjacent.

## Example

```text
input:  [[1, 1, 0], [0, 1, 1], [1, 1, 1]]
output: 3
```

## Approach

Minimum vertex cover of a bipartite grid equals its **maximum matching** (König).

## Complexity

- Time: O((mn)^2)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
