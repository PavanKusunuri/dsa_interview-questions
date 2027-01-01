# Typing on a Circular Typewriter

**Difficulty:** Easy · **Source:** [LeetCode 1974](https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/)

## Problem

A pointer on a circle of letters starts at `a`. Moving one step or typing takes one second.

## Example

```text
input:  "abc"
output: 5
```

## Approach

For each letter take the shorter way around, plus one to type.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
