# Minimize Maximum Value in a Grid

**Difficulty:** Hard · **Source:** [LeetCode 2371](https://leetcode.com/problems/minimize-maximum-value-in-a-grid/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Replace the distinct values of a grid with positive integers that keep every row and column order, minimising the maximum.

## Example

```text
input:  [[3, 1], [2, 5]]
output: [[2, 1], [1, 2]]
```

## Approach

Process cells **smallest first**, each taking one more than the largest in its row or column so far.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
