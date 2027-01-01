# Manacher's Algorithm

**Difficulty:** Hard · **Source:** Classic interview question

## Problem

Find the length of the longest palindromic substring in linear time.

## Example

```text
input:  "abacaba"
output: 7
```

## Approach

Insert separators (`abba` becomes `^#a#b#b#a#$`) so every palindrome has odd length. For each position keep its radius.

A palindrome found earlier with right edge `right` mirrors information: position `i` starts with radius `min(right - i, radius[mirror])` and only expands beyond that. Each expansion pushes `right` forward, so total work is linear.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
