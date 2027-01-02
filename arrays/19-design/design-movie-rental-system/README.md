# Design Movie Rental System

**Difficulty:** Hard · **Source:** [LeetCode 1912](https://leetcode.com/problems/design-movie-rental-system/)

## Problem

A movie rental system that lists the cheapest free and rented copies.

## Example

```text
operations: ["MovieRentingSystem", "search", "rent", "rent", "report", "drop", "search"]
arguments:  [[3, [[0, 1, 5], [0, 2, 6], [0, 3, 7], [1, 1, 4], [1, 2, 7], [2, 1, 5]]], [1], [0, 1], [1, 2], [], [1, 2], [2]]
results:    [null, [1, 0, 2], null, null, [[0, 1], [1, 2]], null, [0, 1]]
```

## Approach

Keep **sorted lists**: free copies per movie by (price, shop), and rented ones by (price, shop, movie).

## Complexity

- Time: O(log n) search plus list updates
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
