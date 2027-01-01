# Permutations of a String

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Return all **distinct** permutations of a string, in sorted order.

## Example

```text
input:  "abc"
output: ["abc", "acb", "bac", "bca", "cab", "cba"]
```

## Approach

Sort the characters, then backtrack with a `used` array. To skip duplicates, never use a character if an identical earlier one is still unused at this level.

## Complexity

- Time: O(n * n!)
- Space: O(n) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
