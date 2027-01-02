# Subsequences with Equal Letter Counts

**Difficulty:** Medium · **Source:** [LeetCode 2539](https://leetcode.com/problems/count-the-number-of-good-subsequences/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count non-empty subsequences in which all letters present occur equally often, modulo 1e9+7.

## Example

```text
input:  "aabb"
output: 11
```

## Approach

Fix the shared frequency `f`: every letter is either skipped or picks `f` of its copies, so multiply `1 + C(count, f)` and remove the empty choice.

## Complexity

- Time: O(26 * n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
