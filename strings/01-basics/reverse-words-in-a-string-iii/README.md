# Reverse Words in a String III

**Difficulty:** Easy · **Source:** [LeetCode 557](https://leetcode.com/problems/reverse-words-in-a-string-iii/)

## Problem

Reverse the characters inside each word while keeping the word order and spaces.

## Example

```text
input:  "Let's take LeetCode contest"
output: "s'teL ekat edoCteeL tsetnoc"
```

## Approach

Split on single spaces, reverse each piece, and join with spaces again. Splitting on exactly `' '` preserves runs of spaces.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
