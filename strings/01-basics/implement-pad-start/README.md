# Implement padStart()

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Pad the front of `s` with `fill` (repeated and cut as needed) until it is `length` long.

## Example

```text
input:  "7", 3, "0"
output: "007"
```

## Approach

Compute how many characters are missing, build the padding cyclically with `i % len(fill)`, and prepend it.

## Complexity

- Time: O(length)
- Space: O(length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
