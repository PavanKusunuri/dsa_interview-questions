# Shortest Run-Length Encoding with Nesting

**Difficulty:** Hard · **Source:** [LeetCode 471](https://leetcode.com/problems/encode-string-with-shortest-length/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Encode a string as `k[part]` blocks, possibly nested, so that the result is as short as possible.

## Example

```text
input:  "aaa"
output: "aaa"
```

## Approach

DP over substrings: keep it as is, **split** it in two, or, when it is a repetition of a smaller unit, write the count around the unit's best encoding.

## Complexity

- Time: O(n^3)
- Space: O(n^2) strings

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
