# Smallest Permutation for an Up-Down Pattern

**Difficulty:** Medium · **Source:** [LeetCode 484](https://leetcode.com/problems/find-permutation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

`I` means the next number is bigger, `D` smaller. Return the smallest permutation of `1..n+1` matching the pattern.

## Example

```text
input:  "I"
output: [1, 2]
```

## Approach

Push numbers while reading `D`s and **pop them all** at each `I` or at the end, which reverses exactly the falling runs.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
