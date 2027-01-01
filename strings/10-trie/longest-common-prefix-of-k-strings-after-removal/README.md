# Longest Prefix Shared by K Words after a Removal

**Difficulty:** Hard · **Source:** [LeetCode 3485](https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/)

## Problem

For each index, remove that word and find the longest prefix shared by at least `k` of the rest.

## Example

```text
input:  ["jump", "run", "run", "jump", "run"], 2
output: [3, 4, 4, 3, 4]
```

## Approach

A **trie** with pass counts marks the prefixes shared by `k` or more words, counted per depth. Removing a word only spoils a depth if the **single** good prefix there lies on its path with exactly `k` words.

## Complexity

- Time: O(total length)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
