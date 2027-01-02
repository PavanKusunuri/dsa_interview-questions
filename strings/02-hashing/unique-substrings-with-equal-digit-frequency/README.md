# Distinct Substrings with Balanced Digits

**Difficulty:** Medium · **Source:** [LeetCode 2168](https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count the different substrings in which all digits present occur equally often.

## Example

```text
input:  "1212"
output: 5
```

## Approach

Extend from every start with running counts; balanced means `max * distinct == length`. Collect the matches in a set.

## Complexity

- Time: O(n^3) with substring copies
- Space: O(n^3)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
