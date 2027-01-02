# Count Hyphenated Words in Chunked Text

**Difficulty:** Medium · **Source:** [LeetCode 3926](https://leetcode.com/problems/count-valid-word-occurrences/)

## Problem

Join the chunks into one text. A word is made of lower-case letters, plus single hyphens that have a letter on both sides. Count how often each query appears as a word.

## Example

```text
input:  ["hello wor", "ld hello"], ["hello", "world", "wor"]
output: [2, 1, 0]
```

## Approach

Join first, since a word can span chunks. The pattern **letters followed by (hyphen + letters) groups** matches exactly the words; count them.

## Complexity

- Time: O(total length)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
