# Simplify Path

**Difficulty:** Medium · **Source:** [LeetCode 71](https://leetcode.com/problems/simplify-path/)

## Problem

Turn a Unix absolute path into its canonical form.

## Example

```text
input:  "/home/"
output: "/home"
```

## Approach

Split on `/`. Ignore empty parts and `.`; `..` pops a directory if there is one; anything else (including `...`) is a name.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
