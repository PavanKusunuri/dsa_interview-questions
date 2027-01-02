# Remove All Ones With Row and Column Flips II

**Difficulty:** Medium · **Source:** [LeetCode 2174](https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Choose a cell holding `1` and clear its whole row and column. Return the fewest operations to clear the grid.

## Example

```text
input:  [[1, 1, 1], [1, 1, 1], [0, 1, 0]]
output: 2
```

## Approach

**BFS over bitmask states** of the grid (`mn <= 15`).

## Complexity

- Time: O(2^(mn) mn)
- Space: O(2^(mn))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
