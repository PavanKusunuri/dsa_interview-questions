# Minimum Insertions to Balance Parentheses

**Difficulty:** Medium · **Source:** [LeetCode 1541](https://leetcode.com/problems/minimum-insertions-to-balance-a-parentheses-string/)

## Problem

Here every `(` needs **two** consecutive `)`. Find the minimum insertions.

## Example

```text
input:  "(()))"
output: 1
```

## Approach

Track how many `)` are still owed (`need`).
- `(`: if `need` is odd, insert one `)` first, then owe 2 more.
- `)`: pay one; if nothing was owed, insert a `(` and owe 1.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
