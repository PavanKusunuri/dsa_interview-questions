# Backspace String Compare

**Difficulty:** Easy · **Source:** [LeetCode 844](https://leetcode.com/problems/backspace-string-compare/)

## Problem

`#` means backspace. Do the two typed strings end up equal?

## Example

```text
input:  "ab#c", "ad#c"
output: true
```

## Approach

A stack works but uses O(n) space. **O(1) space:** read both strings from the end; count pending backspaces and skip that many characters before comparing.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
