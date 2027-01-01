# Implement split()

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Split `s` on a non-empty separator without using the built-in split. Keep empty pieces.

## Example

```text
input:  "a,b,,c", ","
output: ["a", "b", "", "c"]
```

## Approach

Scan for the separator. Each match closes the current piece and skips past the whole separator. The final piece is always added.

## Complexity

- Time: O(n * m), where m is the separator length
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
