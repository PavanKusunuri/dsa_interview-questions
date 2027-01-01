# Longest Repeating Subsequence

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Find the length of the longest subsequence that appears twice using different positions.

## Example

```text
input:  "axxzxy"
output: 2
```

## Approach

LCS of the string with **itself**, with one extra rule: a character cannot match its own index.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
