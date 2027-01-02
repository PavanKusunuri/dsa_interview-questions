# N-Queens

**Difficulty:** Hard · **Source:** [LeetCode 51](https://leetcode.com/problems/n-queens/)

## Problem

Every way to place `n` non-attacking queens on an `n x n` board.

## Example

```text
input:  4
output: [[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]]
```

## Approach

Place one queen per row, tracking used **columns and both diagonals** in sets.

## Complexity

- Time: O(n!)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
