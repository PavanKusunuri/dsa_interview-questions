# Closest Shorthand Colour

**Difficulty:** Easy · **Source:** [LeetCode 800](https://leetcode.com/problems/similar-rgb-color/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the colour of the form `#aabbcc` (each pair doubled) closest to the given one.

## Example

```text
input:  "#09f166"
output: "#11ee66"
```

## Approach

The channels are independent, and a doubled pair is a multiple of 17, so **round each channel** to the nearest multiple of 17.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
