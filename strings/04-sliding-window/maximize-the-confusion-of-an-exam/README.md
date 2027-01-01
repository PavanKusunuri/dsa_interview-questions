# Maximize the Confusion of an Exam

**Difficulty:** Medium · **Source:** [LeetCode 2024](https://leetcode.com/problems/maximize-the-confusion-of-an-exam/)

## Problem

A string of `T` and `F`. Change at most `k` characters to maximise the longest run of equal characters.

## Example

```text
input:  "TTFF", 2
output: 4
```

## Approach

A window is valid while the **smaller** of its T and F counts is at most `k`. Slide it whenever it is not.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
