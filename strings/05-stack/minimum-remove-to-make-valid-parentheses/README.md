# Minimum Remove to Make Valid Parentheses

**Difficulty:** Medium · **Source:** [LeetCode 1249](https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/)

## Problem

Delete as few brackets as possible so the string (letters plus brackets) is valid.

## Example

```text
input:  "lee(t(c)o)de)"
output: "lee(t(c)o)de"
```

## Approach

Keep a stack of indices of unmatched `(`. Mark unmatched `)` immediately. Whatever remains on the stack is also unmatched. Rebuild without the marked positions.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
