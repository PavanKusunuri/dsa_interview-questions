# Sentence Screen Fitting

**Difficulty:** Medium · **Source:** [LeetCode 418](https://leetcode.com/problems/sentence-screen-fitting/)

## Problem

How many times does a sentence fit on a `rows x cols` screen without splitting words?

## Example

```text
input:  ["hello", "world"], 2, 8
output: 1
```

## Approach

Treat the sentence as one looping string with a trailing space. Each row advances a pointer by `cols`, then backs up (or steps forward) to a word boundary.

## Complexity

- Time: O(rows * L), where L is the longest word
- Space: O(sentence length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
