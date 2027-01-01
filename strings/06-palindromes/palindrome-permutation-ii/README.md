# Palindrome Permutation II

**Difficulty:** Medium · **Source:** [LeetCode 267](https://leetcode.com/problems/palindrome-permutation-ii/)

## Problem

Return all distinct palindromes formed from the letters of `s`.

## Example

```text
input:  "aabb"
output: ["abba", "baab"]
```

## Approach

If more than one letter has an odd count, there are none. Otherwise permute just **half** of the letters (backtracking over counts avoids duplicates) and mirror it around the middle.

## Complexity

- Time: O(n * (n/2)!)
- Space: O(n) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
