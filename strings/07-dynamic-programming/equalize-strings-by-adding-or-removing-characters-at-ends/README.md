# Equalise by Editing Only the Ends

**Difficulty:** Medium · **Source:** [LeetCode 3135](https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Add or remove characters at either end of `initial` to turn it into `target`.

## Example

```text
input:  "abcde", "cdef"
output: 3
```

## Approach

Whatever survives is a **common substring**, so keep the longest one and pay for everything else on both sides.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
