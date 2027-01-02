# Maximum Subtree of the Same Color

**Difficulty:** Medium · **Source:** [LeetCode 3004](https://leetcode.com/problems/maximum-subtree-of-the-same-color/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

In a tree rooted at 0, return the size of the largest subtree whose nodes all share one colour.

## Example

```text
input:  [[0, 1], [0, 2], [0, 3]], [1, 1, 2, 3]
output: 1
```

## Approach

**Post-order**: a subtree is uniform if every child subtree is and matches its colour.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
