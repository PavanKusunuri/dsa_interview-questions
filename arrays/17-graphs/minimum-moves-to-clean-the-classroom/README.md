# Minimum Moves to Clean the Classroom

**Difficulty:** Medium · **Source:** [LeetCode 3568](https://leetcode.com/problems/minimum-moves-to-clean-the-classroom/)

## Problem

Fewest moves to collect all litter with limited, refillable energy.

## Example

```text
input:  ["S.", "XL"], 2
output: 2
```

## Approach

**BFS over (cell, collected set)**, revisiting a state only with more energy than before.

## Complexity

- Time: O(mn 2^L E)
- Space: O(mn 2^L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
