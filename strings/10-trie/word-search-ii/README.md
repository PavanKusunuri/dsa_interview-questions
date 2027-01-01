# Word Search II

**Difficulty:** Hard · **Source:** [LeetCode 212](https://leetcode.com/problems/word-search-ii/)

## Problem

Find every word from a list that can be traced in the grid.

## Example

```text
input:  [["o", "a", "a", "n"], ["e", "t", "a", "e"], ["i", "h", "k", "r"], ["i", "f", "l", "v"]], ["oath", "pea", "eat", "rain"]
output: ["eat", "oath"]
```

## Approach

Searching each word separately is too slow. Put all words in a **trie** and run one DFS per cell, following trie edges. Remove a word once found, and prune empty trie branches.

## Complexity

- Time: O(m * n * 3^L)
- Space: O(total characters in words)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
