# Long Pressed Name

**Difficulty:** Easy · **Source:** [LeetCode 925](https://leetcode.com/problems/long-pressed-name/)

## Problem

Could `typed` be `name` with some keys held down (characters repeated)?

## Example

```text
input:  "alex", "aaleex"
output: true
```

## Approach

Every typed character must either match the next character of `name`, or repeat the previous typed one. At the end all of `name` must be used.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
