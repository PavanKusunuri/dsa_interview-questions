# Determine if String Halves Are Alike

**Difficulty:** Easy · **Source:** [LeetCode 1704](https://leetcode.com/problems/determine-if-string-halves-are-alike/)

## Problem

Do the two halves of an even-length string contain the same number of vowels?

## Example

```text
input:  "book"
output: true
```

## Approach

Count `+1` for vowels in the first half and `-1` in the second.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
