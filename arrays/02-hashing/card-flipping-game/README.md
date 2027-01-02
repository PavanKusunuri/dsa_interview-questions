# Card Flipping Game

**Difficulty:** Medium · **Source:** [LeetCode 822](https://leetcode.com/problems/card-flipping-game/)

## Problem

Smallest number that can face down on some card while facing up on none.

## Example

```text
input:  [1, 2, 4, 4, 7], [1, 3, 4, 1, 3]
output: 2
```

## Approach

A number on **both sides of one card** can never be good; every other number can.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
