# Satisfiability of Equality Equations

**Difficulty:** Medium · **Source:** [LeetCode 990](https://leetcode.com/problems/satisfiability-of-equality-equations/)

## Problem

Equations look like `a==b` or `a!=b`. Can all hold at once?

## Example

```text
input:  ["a==b", "b!=a"]
output: false
```

## Approach

First union every `==` pair, then check that no `!=` pair ended up in the same set. The order of the two passes matters.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
