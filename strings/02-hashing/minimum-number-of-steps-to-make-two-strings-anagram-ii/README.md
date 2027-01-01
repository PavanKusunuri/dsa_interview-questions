# Appends Needed to Make Anagrams

**Difficulty:** Medium · **Source:** [LeetCode 2186](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/)

## Problem

Append letters to either string until they are anagrams. How few appends?

## Example

```text
input:  "leetcode", "coats"
output: 7
```

## Approach

Every unit of difference in a letter's count needs one append.

## Complexity

- Time: O(n + m)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
