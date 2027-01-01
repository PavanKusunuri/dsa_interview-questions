# Decode String

**Difficulty:** Medium · **Source:** [LeetCode 394](https://leetcode.com/problems/decode-string/)

## Problem

Expand encodings like `3[a2[c]]` into `accaccacc`.

## Example

```text
input:  "3[a]2[bc]"
output: "aaabcbc"
```

## Approach

Keep the string being built and the current number. On `[`, push both and start fresh. On `]`, pop and append the inner string repeated. Numbers can have several digits.

## Complexity

- Time: O(output length)
- Space: O(output length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
