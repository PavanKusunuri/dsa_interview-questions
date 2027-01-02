# Remove All Ones With Row and Column Flips

**Difficulty:** Medium · **Source:** [LeetCode 2128](https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Flipping whole rows or columns, can a binary grid be made all zeros?

## Example

```text
input:  [[0, 1, 0], [1, 0, 1], [0, 1, 0]]
output: true
```

## Approach

Every row must equal the first row **or its complement**.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
