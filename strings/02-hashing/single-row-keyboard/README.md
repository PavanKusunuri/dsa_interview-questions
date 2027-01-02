# Typing Time on a One-Row Keyboard

**Difficulty:** Easy · **Source:** [LeetCode 1165](https://leetcode.com/problems/single-row-keyboard/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

With all keys in one row and one finger starting at the left end, how long does typing a word take?

## Example

```text
input:  "abcdefghijklmnopqrstuvwxyz", "cba"
output: 4
```

## Approach

Store each key's position and add the distances between consecutive ones.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
