# Word Prefix in a Sentence

**Difficulty:** Easy · **Source:** [LeetCode 1455](https://leetcode.com/problems/check-if-a-word-occurs-as-a-prefix-of-any-word-in-a-sentence/)

## Problem

Return the 1-based index of the first word that starts with `search_word`, or -1.

## Example

```text
input:  "i love eating burger", "burg"
output: 4
```

## Approach

Split and test each word.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
