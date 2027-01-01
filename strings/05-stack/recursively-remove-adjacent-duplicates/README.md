# Recursively Remove All Adjacent Duplicates

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Remove every run of two or more equal characters, repeating until none remain. Unlike pairs-only removal, the **whole run** goes.

## Example

```text
input:  "geeksforgeek"
output: "gksforgk"
```

## Approach

Each pass keeps only runs of length 1. Repeat while something changed.

## Complexity

- Time: O(n^2) worst case
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
