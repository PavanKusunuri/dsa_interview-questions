# Substring with Concatenation of All Words

**Difficulty:** Hard · **Source:** [LeetCode 30](https://leetcode.com/problems/substring-with-concatenation-of-all-words/)

## Problem

All `words` have the same length. Find every start index where a concatenation of all of them (any order) begins.

## Example

```text
input:  "barfoothefoobarman", ["foo", "bar"]
output: [0, 9]
```

## Approach

Treat the string as a sequence of word-sized tokens. For each of the `w` possible offsets, run a sliding window over tokens:
- Unknown token: reset the window.
- Token seen too often: shrink from the left.
- Window holds `len(words)` tokens: record the start.

## Complexity

- Time: O(n * w), where w is the word length
- Space: O(total length of words)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
