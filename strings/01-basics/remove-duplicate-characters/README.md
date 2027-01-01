# Remove Duplicate Characters

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Keep only the first occurrence of each character, preserving order.

## Example

```text
input:  "programming"
output: "progamin"
```

## Approach

Both languages have insertion-ordered sets (Python through `dict.fromkeys`), which does exactly this.

## Complexity

- Time: O(n)
- Space: O(k), where k is the number of distinct characters

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
