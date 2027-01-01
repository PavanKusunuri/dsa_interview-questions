# Valid After Substitutions of abc

**Difficulty:** Medium · **Source:** [LeetCode 1003](https://leetcode.com/problems/check-if-word-is-valid-after-substitutions/)

## Problem

Starting from empty, you may insert `abc` anywhere, repeatedly. Can you produce `s`?

## Example

```text
input:  "aabcbc"
output: true
```

## Approach

Reverse the process: whenever the stack ends in `abc`, remove it. The string is valid if nothing remains.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
