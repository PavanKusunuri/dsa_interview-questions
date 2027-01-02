# The Knight’s Tour

**Difficulty:** Medium · **Source:** [LeetCode 2664](https://leetcode.com/problems/the-knights-tour/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Starting at `(r, c)` on an `m x n` board, return a grid giving the order in which a knight visits every square exactly once.

## Example

```text
input:  1, 1, 0, 0
output: [[0]]   (other answers may also be valid)
```

## Approach

**Backtracking**, trying the most constrained square first (Warnsdorff's rule).

## Complexity

- Time: O(8^(mn)) worst case
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
