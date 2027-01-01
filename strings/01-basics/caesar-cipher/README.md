# Caesar Cipher

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Shift every letter by `k` positions, wrapping around and keeping case. Other characters stay.

## Example

```text
input:  "Hello, World!", 3
output: "Khoor, Zruog!"
```

## Approach

Subtract the base (`a` or `A`), add `k` modulo 26, add the base back. A negative `k` decrypts.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
