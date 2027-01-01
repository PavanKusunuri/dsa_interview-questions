# Remove Outermost Parentheses

**Difficulty:** Easy · **Source:** [LeetCode 1021](https://leetcode.com/problems/remove-outermost-parentheses/)

## Problem

Split a valid string into primitive groups and remove the outer pair of each.

## Example

```text
input:  "(()())(())"
output: "()()()"
```

## Approach

Track depth. Keep a `(` only if depth was already above 0, and a `)` only if depth stays above 0 after closing.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
