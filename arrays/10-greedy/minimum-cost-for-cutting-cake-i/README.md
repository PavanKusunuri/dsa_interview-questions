# Minimum Cost for Cutting Cake I

**Difficulty:** Medium · **Source:** [LeetCode 3218](https://leetcode.com/problems/minimum-cost-for-cutting-cake-i/)

## Problem

Cheapest way to cut a small cake into unit squares.

## Example

```text
input:  3, 2, [1, 3], [5]
output: 13
```

## Approach

Make the **most expensive cuts first**: each costs once per piece it crosses.

## Complexity

- Time: O((m + n) log(m + n))
- Space: O(m + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
