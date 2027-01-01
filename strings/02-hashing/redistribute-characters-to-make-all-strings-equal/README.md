# Redistribute Characters Evenly

**Difficulty:** Easy · **Source:** [LeetCode 1897](https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/)

## Problem

Characters can be moved between words. Can all words be made identical?

## Example

```text
input:  ["abc", "aabc", "bc"]
output: true
```

## Approach

Every letter's total count must be divisible by the number of words.

## Complexity

- Time: O(total characters)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
