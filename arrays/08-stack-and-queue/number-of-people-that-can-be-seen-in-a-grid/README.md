# Number of People That Can Be Seen in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 2282](https://leetcode.com/problems/number-of-people-that-can-be-seen-in-a-grid/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each person sees to the right and downward: another is visible if everyone between is shorter than both. Return how many each person sees.

## Example

```text
input:  [[3, 1, 4, 2, 5]]
output: [[2, 1, 2, 1, 0]]
```

## Approach

A **monotonic stack** scanned from the far end, run on every row and every column.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
