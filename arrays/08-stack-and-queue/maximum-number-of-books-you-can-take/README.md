# Maximum Number of Books You Can Take

**Difficulty:** Hard · **Source:** [LeetCode 2355](https://leetcode.com/problems/maximum-number-of-books-you-can-take/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Take books from a contiguous range of shelves, each shelf strictly more than the one before. Return the most books.

## Example

```text
input:  [8, 5, 2, 7, 9]
output: 19
```

## Approach

For each right end the best choice is a **decreasing-by-one staircase** until a tighter shelf; a stack finds that shelf.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
