# Merge Strings Alternately

**Difficulty:** Easy · **Source:** [LeetCode 1768](https://leetcode.com/problems/merge-strings-alternately/)

## Problem

Merge two words by taking letters in turn, starting with the first. Append whatever is left of the longer one.

## Example

```text
input:  "abc", "pqr"
output: "apbqcr"
```

## Approach

Loop up to the longer length and add each character only if that index exists.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
