# Reverse Vowels of a String

**Difficulty:** Easy · **Source:** [LeetCode 345](https://leetcode.com/problems/reverse-vowels-of-a-string/)

## Problem

Reverse only the vowels of `s` (upper or lower case). All other characters stay where they are.

## Example

```text
input:  "IceCreAm"
output: "AceCreIm"
```

## Approach

Two pointers. Move each one inward until it sits on a vowel, swap the pair, and continue.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
