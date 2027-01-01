# Insertions to Make Repeated abc

**Difficulty:** Medium · **Source:** [LeetCode 2645](https://leetcode.com/problems/minimum-additions-to-make-valid-string/)

## Problem

Insert as few letters as possible so the string becomes `abc` repeated.

## Example

```text
input:  "b"
output: 2
```

## Approach

A new group starts whenever a letter is not larger than the one before it. The answer is `3 * groups - length`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
