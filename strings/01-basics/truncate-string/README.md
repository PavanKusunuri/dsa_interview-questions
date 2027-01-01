# Truncate a String

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

If `s` is longer than `limit`, cut it and append `...` so the result is exactly `limit` long. Assume `limit >= 3`.

## Example

```text
input:  "Hello World", 8
output: "Hello..."
```

## Approach

Keep `limit - 3` characters and add the three dots. Strings that already fit are returned unchanged.

## Complexity

- Time: O(limit)
- Space: O(limit)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
