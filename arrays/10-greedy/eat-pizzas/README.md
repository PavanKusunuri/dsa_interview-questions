# Eat Pizzas!

**Difficulty:** Medium · **Source:** [LeetCode 3457](https://leetcode.com/problems/eat-pizzas/)

## Problem

Most weight gained when each day's four pizzas count only one.

## Example

```text
input:  [1, 2, 3, 4, 5, 6, 7, 8]
output: 14
```

## Approach

Odd days take the **largest values one each**; even days then spend two large ones per gain.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
