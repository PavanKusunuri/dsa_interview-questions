# Implement Trie (Prefix Tree)

**Difficulty:** Medium · **Source:** [LeetCode 208](https://leetcode.com/problems/implement-trie-prefix-tree/)

## Problem

Support `insert`, `search` (whole word) and `starts_with` (prefix).

## Example

```text
operations: ["Trie", "insert", "search", "search", "starts_with", "insert", "search"]
arguments:  [[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]
results:    [null, null, true, false, true, null, true]
```

## Approach

Each node maps a character to a child; an end marker says a word finishes here. All operations walk one node per character.

## Complexity

- Time: O(L) per operation
- Space: O(total characters inserted)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
