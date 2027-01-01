# Moves to Gather All Balls in Each Box

**Difficulty:** Medium · **Source:** [LeetCode 1769](https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/)

## Problem

For every box, how many one-step moves bring all balls there?

## Example

```text
input:  "110"
output: [1, 1, 3]
```

## Approach

Two sweeps. Carry the number of balls passed; each step further adds that many moves.

## Complexity

- Time: O(n)
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
