# Clear Digits

**Difficulty:** Easy · **Source:** [LeetCode 3174](https://leetcode.com/problems/clear-digits/)

## Problem

Each digit deletes itself and the closest non-digit to its left.

## Example

```text
input:  "abc"
output: "abc"
```

## Approach

A stack: push letters, pop on a digit.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
