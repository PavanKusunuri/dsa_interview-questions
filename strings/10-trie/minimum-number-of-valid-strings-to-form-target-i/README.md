# Fewest Word Prefixes to Build Target I

**Difficulty:** Medium · **Source:** [LeetCode 3291](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-i/)

## Problem

A valid piece is any prefix of any word. Return the fewest pieces forming `target`, or -1.

## Example

```text
input:  ["abc", "aaaaa", "bcdef"], "aabcdabc"
output: 3
```

## Approach

**Aho-Corasick** over the words gives, at each position, the longest piece ending there. Because shorter pieces are also valid, taking that longest one is optimal.

## Complexity

- Time: O(total word length + n)
- Space: O(total word length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
