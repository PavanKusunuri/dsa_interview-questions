# Fruits Into Baskets III

**Difficulty:** Medium · **Source:** [LeetCode 3479](https://leetcode.com/problems/fruits-into-baskets-iii/)

## Problem

Fruit types left unplaced when each takes the leftmost big-enough basket (large input).

## Example

```text
input:  [4, 2, 5], [3, 5, 4]
output: 1
```

## Approach

A **max segment tree** walked leftmost-first finds each basket.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
