# Substrings with a Given Zero to One Ratio

**Difficulty:** Medium · **Source:** [LeetCode 2489](https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count substrings of a binary string where `zeros : ones` equals `num1 : num2`.

## Example

```text
input:  "0110011", 1, 2
output: 4
```

## Approach

The condition is `zeros * num2 - ones * num1 = 0`, so count **equal prefix values** of that expression.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
