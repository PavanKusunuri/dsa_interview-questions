# Positions Ending with Their Own Index

**Difficulty:** Medium · **Source:** [LeetCode 3817](https://leetcode.com/problems/good-indices-in-a-digit-string/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Index `i` is good if the substring ending at `i` spells the number `i`.

## Example

```text
input:  "0234567890112"
output: [0, 11, 12]
```

## Approach

Compare the slice that has as many characters as `str(i)`.

## Complexity

- Time: O(n log n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
