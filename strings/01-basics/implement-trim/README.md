# Implement trim()

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Remove leading and trailing whitespace (space, tab, newline) without using the built-in trim.

## Example

```text
input:  "  hi there \n"
output: "hi there"
```

## Approach

Move a start index forward and an end index backward past whitespace, then slice once. Avoid removing one character at a time, which is O(n^2).

## Complexity

- Time: O(n)
- Space: O(n) for the result

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
