# Remove Interval

**Difficulty:** Medium · **Source:** [LeetCode 1272](https://leetcode.com/problems/remove-interval/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Remove `to_be_removed` from a sorted list of disjoint half-open intervals and return what remains.

## Example

```text
input:  [[0, 2], [3, 4], [5, 7]], [1, 6]
output: [[0, 1], [6, 7]]
```

## Approach

Each interval keeps at most a **left piece and a right piece**.

## Complexity

- Time: O(n)
- Space: O(1) extra

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
