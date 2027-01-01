# Count Valid Words in a Sentence

**Difficulty:** Easy · **Source:** [LeetCode 2047](https://leetcode.com/problems/number-of-valid-words-in-a-sentence/)

## Problem

A token is valid with no digits, at most one hyphen between letters, and at most one of `!.,` only at the end.

## Example

```text
input:  "cat and  dog"
output: 3
```

## Approach

The three rules fit in one regular expression.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
