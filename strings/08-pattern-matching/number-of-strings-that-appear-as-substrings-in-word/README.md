# Patterns That Appear in a Word

**Difficulty:** Easy · **Source:** [LeetCode 1967](https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/)

## Problem

Count the patterns that are substrings of `word`.

## Example

```text
input:  ["a", "abc", "bc", "d"], "abc"
output: 3
```

## Approach

Test each one. For very many patterns an Aho-Corasick automaton scans the word once.

## Complexity

- Time: O(n * m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
