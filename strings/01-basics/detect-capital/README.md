# Detect Capital

**Difficulty:** Easy · **Source:** [LeetCode 520](https://leetcode.com/problems/detect-capital/)

## Problem

A word uses capitals correctly if it is all upper case, all lower case, or only its first letter is upper case. Check a word.

## Example

```text
input:  "USA"
output: true
```

## Approach

Count the upper-case letters. Valid counts are: all of them, none, or exactly one that is the first letter.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
