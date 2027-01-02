# Sparse Matrix Multiplication

**Difficulty:** Medium · **Source:** [LeetCode 311](https://leetcode.com/problems/sparse-matrix-multiplication/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Multiply two sparse matrices.

## Example

```text
input:  [[1, 0, 0], [-1, 0, 3]], [[7, 0, 0], [0, 0, 0], [0, 0, 1]]
output: [[7, 0, 0], [-7, 0, 3]]
```

## Approach

Loop over **non-zero entries only**: for each `a[i][k]`, add into row `i` using row `k` of `b`.

## Complexity

- Time: O(m k n) worst case
- Space: O(n) extra

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
