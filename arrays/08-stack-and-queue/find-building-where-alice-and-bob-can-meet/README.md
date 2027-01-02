# Find Building Where Alice and Bob Can Meet

**Difficulty:** Hard · **Source:** [LeetCode 2940](https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/)

## Problem

For each query, the leftmost building both people can move to.

## Example

```text
input:  [6, 4, 8, 5, 2, 7], [[0, 1], [0, 3], [2, 4], [3, 4], [2, 2]]
output: [2, 5, -1, 5, 2]
```

## Approach

Answer queries offline from right to left with a **monotonic stack** and binary search.

## Complexity

- Time: O((n + q) log n)
- Space: O(n + q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
