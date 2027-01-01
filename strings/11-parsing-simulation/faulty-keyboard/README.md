# Faulty Keyboard

**Difficulty:** Easy · **Source:** [LeetCode 2810](https://leetcode.com/problems/faulty-keyboard/)

## Problem

Typing `i` reverses what is on the screen. Return the final text.

## Example

```text
input:  "string"
output: "rtsng"
```

## Approach

Use a **deque** and a direction flag, so reversing is free.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
