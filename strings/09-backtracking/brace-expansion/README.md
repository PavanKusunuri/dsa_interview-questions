# Brace Expansion

**Difficulty:** Medium · **Source:** [LeetCode 1087](https://leetcode.com/problems/brace-expansion/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Expand a pattern like `{a,b}c{d,e}f` into all words it describes.

## Example

```text
input:  "{a,b}c{d,e}f"
output: ["acdf", "acef", "bcdf", "bcef"]
```

## Approach

Parse into a list of option groups (a plain letter is a group of one), then take their cartesian product.

## Complexity

- Time: O(L * number of words)
- Space: O(L * number of words)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
