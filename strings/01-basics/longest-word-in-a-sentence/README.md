# Longest Word in a Sentence

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Return the longest run of letters or digits in a sentence. On a tie, return the first.

## Example

```text
input:  "The quick brown fox!"
output: "quick"
```

## Approach

Extract the words with a pattern (so punctuation does not count) and keep the first maximum.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
