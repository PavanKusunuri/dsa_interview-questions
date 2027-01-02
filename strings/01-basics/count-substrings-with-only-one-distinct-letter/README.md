# Substrings of One Repeated Letter

**Difficulty:** Easy · **Source:** [LeetCode 1180](https://leetcode.com/problems/count-substrings-with-only-one-distinct-letter/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count the substrings made of a single repeated letter.

## Example

```text
input:  "aaaba"
output: 8
```

## Approach

Each position adds as many substrings as the length of the **run ending there**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
