# Integer to English Words

**Difficulty:** Hard · **Source:** [LeetCode 273](https://leetcode.com/problems/integer-to-english-words/)

## Problem

Spell a non-negative integer below 2^31 in English.

## Example

```text
input:  123
output: "One Hundred Twenty Three"
```

## Approach

Handle the number in **groups of three digits**, each followed by its scale (Thousand, Million, Billion). A helper spells 1..999. Zero is a special case.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
