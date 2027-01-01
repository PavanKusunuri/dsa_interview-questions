# Longest Valid Parentheses

**Difficulty:** Hard · **Source:** [LeetCode 32](https://leetcode.com/problems/longest-valid-parentheses/)

## Problem

Find the length of the longest well-formed substring of `(` and `)`.

## Example

```text
input:  "(()"
output: 2
```

## Approach

Stack of indices, seeded with -1 as the "last unmatched position".
- `(`: push its index.
- `)`: pop. If the stack is empty, this `)` is the new barrier; push it. Otherwise the valid length ends here and starts after the new top.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
