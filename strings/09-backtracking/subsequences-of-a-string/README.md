# All Subsequences (Power Set) of a String

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Return all non-empty subsequences of `s`.

## Example

```text
input:  "abc"
output: ["a", "b", "c", "ab", "ac", "bc", "abc"]
```

## Approach

Each character is either taken or not. Iteratively, every new character doubles the set of subsequences.

## Complexity

- Time: O(n * 2^n)
- Space: O(n * 2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
