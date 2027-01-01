# Keyboard Row

**Difficulty:** Easy · **Source:** [LeetCode 500](https://leetcode.com/problems/keyboard-row/)

## Problem

Return the words that can be typed using a single row of a QWERTY keyboard.

## Example

```text
input:  ["Hello", "Alaska", "Dad", "Peace"]
output: ["Alaska", "Dad"]
```

## Approach

A word qualifies when its letter set is a subset of one row.

## Complexity

- Time: O(total characters)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
