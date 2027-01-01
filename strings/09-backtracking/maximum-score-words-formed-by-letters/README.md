# Maximum Score Words Formed by Letters

**Difficulty:** Hard · **Source:** [LeetCode 1255](https://leetcode.com/problems/maximum-score-words-formed-by-letters/)

## Problem

Each letter tile can be used once and has a score. Choose words to maximise the total.

## Example

```text
input:  ["dog", "cat", "dad", "good"], ["a", "a", "c", "d", "d", "d", "g", "o", "o"], [1, 0, 9, 5, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
output: 23
```

## Approach

Backtrack over words: skip it, or take it if enough letters remain, then restore.

## Complexity

- Time: O(2^n * L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
