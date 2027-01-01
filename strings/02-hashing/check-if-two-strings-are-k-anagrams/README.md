# K-Anagrams

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Can two strings of equal length become anagrams by changing at most `k` characters of one of them?

## Example

```text
input:  "anagram", "grammar", 3
output: true
```

## Approach

Count the letters of `a` that have no partner in `b`. Each needs exactly one change.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
