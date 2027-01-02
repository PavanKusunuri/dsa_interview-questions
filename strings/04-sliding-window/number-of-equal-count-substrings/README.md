# Substrings Where Every Letter Appears Count Times

**Difficulty:** Medium · **Source:** [LeetCode 2067](https://leetcode.com/problems/number-of-equal-count-substrings/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count substrings in which each letter present occurs exactly `count` times.

## Example

```text
input:  "aaabcbbcc", 3
output: 3
```

## Approach

For each possible number `d` of distinct letters the length is fixed at `d * count`, so slide a window and track how many letters are **exactly** at `count`.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
