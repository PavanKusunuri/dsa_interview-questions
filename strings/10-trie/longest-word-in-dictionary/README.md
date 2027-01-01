# Longest Word Built One Letter at a Time

**Difficulty:** Medium · **Source:** [LeetCode 720](https://leetcode.com/problems/longest-word-in-dictionary/)

## Problem

Find the longest word whose every prefix is also in the list (smallest alphabetically on ties).

## Example

```text
input:  ["w", "wo", "wor", "worl", "world"]
output: "world"
```

## Approach

Sort the words. A word is buildable if it has one letter, or the word minus its last letter is already buildable. Keep the first longest one. A trie DFS through end nodes works equally well.

## Complexity

- Time: O(n log n * L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
