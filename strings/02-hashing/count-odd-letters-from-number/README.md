# Letters Used an Odd Number of Times

**Difficulty:** Easy · **Source:** [LeetCode 3581](https://leetcode.com/problems/count-odd-letters-from-number/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Spell every digit of `n` as an English word and join them. Count the letters appearing an odd number of times.

## Example

```text
input:  41
output: 5
```

## Approach

Toggle a set for every letter.

## Complexity

- Time: O(digits)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
