# Remove Characters Present in Another String

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Remove from `s` every character that appears in `banned`.

## Example

```text
input:  "computer", "cat"
output: "ompuer"
```

## Approach

Put the banned characters in a set and filter. Checking with `in` on a string instead would be O(n * m).

## Complexity

- Time: O(n + m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
