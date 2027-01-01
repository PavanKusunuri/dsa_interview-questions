# Remove Neighbouring Anagrams

**Difficulty:** Easy · **Source:** [LeetCode 2273](https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/)

## Problem

Repeatedly delete a word that is an anagram of the word before it.

## Example

```text
input:  ["abba", "baba", "bbaa", "cd", "cd"]
output: ["abba", "cd"]
```

## Approach

Keep a word only if its sorted letters differ from those of the previous word.

## Complexity

- Time: O(n * L log L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
