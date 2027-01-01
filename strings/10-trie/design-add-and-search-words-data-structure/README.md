# Add and Search Words

**Difficulty:** Medium · **Source:** [LeetCode 211](https://leetcode.com/problems/design-add-and-search-words-data-structure/)

## Problem

Add words and search with `.` matching any single letter.

## Example

```text
operations: ["WordDictionary", "add_word", "add_word", "add_word", "search", "search", "search", "search"]
arguments:  [[], ["bad"], ["dad"], ["mad"], ["pad"], ["bad"], [".ad"], ["b.."]]
results:    [null, null, null, null, false, true, true, true]
```

## Approach

A trie. For a normal letter follow one child; for `.` try **every** child recursively.

## Complexity

- Time: O(L) to add; O(26^d * L) to search with d dots
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
