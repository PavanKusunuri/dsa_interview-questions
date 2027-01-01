# Design a Food Rating System

**Difficulty:** Medium · **Source:** [LeetCode 2353](https://leetcode.com/problems/design-a-food-rating-system/)

## Problem

Change a food's rating and return the highest-rated food of a cuisine (smallest name on ties).

## Example

```text
operations: ["FoodRatings", "highest_rated", "highest_rated", "change_rating", "highest_rated", "change_rating", "highest_rated"]
arguments:  [[["kimchi", "miso", "sushi", "moussaka", "ramen", "bulgogi"], ["korean", "japanese", "japanese", "greek", "japanese", "korean"], [9, 12, 8, 15, 14, 7]], ["k...
results:    [null, "kimchi", "ramen", null, "sushi", null, "ramen"]
```

## Approach

A heap per cuisine with **lazy deletion**: push a new entry on every change and discard stale entries when they reach the top. JavaScript has no built-in heap, so that version scans the cuisine.

## Complexity

- Time: O(log n) per operation with heaps
- Space: O(n + changes)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
