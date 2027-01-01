# Determine if Two Strings Are Close

**Difficulty:** Medium · **Source:** [LeetCode 1657](https://leetcode.com/problems/determine-if-two-strings-are-close/)

## Problem

Two operations are allowed: swap any two characters, or swap all occurrences of one existing letter with another existing letter. Can `word1` become `word2`?

## Example

```text
input:  "abc", "bca"
output: true
```

## Approach

Swaps make order irrelevant; relabelling lets counts move between letters. So the strings must use the **same set of letters** and have the **same multiset of counts**.

## Complexity

- Time: O(n + k log k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
