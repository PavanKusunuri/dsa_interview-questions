# Shift Distance Between Strings

**Difficulty:** Medium · **Source:** [LeetCode 3361](https://leetcode.com/problems/shift-distance-between-two-strings/)

## Problem

Each letter can be rotated forwards or backwards, with a cost per step depending on the letter left. Minimise the total to turn `s` into `t`.

## Example

```text
input:  "abab", "baba", [100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [1, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
output: 2
```

## Approach

For every position add up both directions (at most 25 steps each) and take the cheaper.

## Complexity

- Time: O(26 * n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
