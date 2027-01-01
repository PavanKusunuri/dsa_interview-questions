# First Repeated Word

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Return the first word that appears for the second time while reading left to right, or `""`.

## Example

```text
input:  "he had had he"
output: "had"
```

## Approach

Keep a set of seen words and stop at the first repeat.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
