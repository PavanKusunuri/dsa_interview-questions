# Remove "b" and "ac" from a String

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Remove every `b` and every `ac`, including ones that form after earlier removals, in one pass.

## Example

```text
input:  "abc"
output: ""
```

## Approach

A stack: skip `b`; when `c` arrives with `a` on top, pop instead of pushing.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
