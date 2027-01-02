# Matchsticks to Square

**Difficulty:** Medium · **Source:** [LeetCode 473](https://leetcode.com/problems/matchsticks-to-square/)

## Problem

Can all the matchsticks form a square?

## Example

```text
input:  [1, 1, 2, 2, 2]
output: true
```

## Approach

Fill four sides, placing **long sticks first** and skipping sides of equal length already tried.

## Complexity

- Time: O(4^n) worst case
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
