# Group Anagrams

**Difficulty:** Medium · **Source:** [LeetCode 49](https://leetcode.com/problems/group-anagrams/)

## Problem

Group the words that are anagrams of each other. Any order is accepted.

## Example

```text
input:  ["eat", "tea", "tan", "ate", "nat", "bat"]
output: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]
```

## Approach

Give every word a signature that is equal exactly for anagrams, then bucket by it.
- Sorted letters: simple, O(L log L) per word.
- 26 letter counts: O(L) per word, better for long words.

## Complexity

- Time: O(n * L log L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
