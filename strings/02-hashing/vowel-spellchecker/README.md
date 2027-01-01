# Vowel Spellchecker

**Difficulty:** Medium · **Source:** [LeetCode 966](https://leetcode.com/problems/vowel-spellchecker/)

## Problem

Correct each query: exact match first, then case-insensitive, then ignoring which vowel is used; else `""`.

## Example

```text
input:  ["KiTe", "kite", "hare", "Hare"], ["kite", "Kite", "KiTe", "Hare", "HARE", "Hear", "hear", "keti", "keet", "keto"]
output: ["kite", "KiTe", "KiTe", "Hare", "hare", "", "", "KiTe", "", "KiTe"]
```

## Approach

Three lookup structures, filled so that the **first** dictionary word wins each key. Vowel-insensitive keys replace every vowel with `*`.

## Complexity

- Time: O(total characters)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
