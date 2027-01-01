# Sorting the Sentence

**Difficulty:** Easy · **Source:** [LeetCode 1859](https://leetcode.com/problems/sorting-the-sentence/)

## Problem

Each word ends with its 1-based position. Restore the sentence.

## Example

```text
input:  "is2 sentence4 This1 a3"
output: "This is a sentence"
```

## Approach

Place each word at the index given by its last digit.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
