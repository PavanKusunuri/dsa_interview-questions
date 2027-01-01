# Longest Common Suffix Queries

**Difficulty:** Hard · **Source:** [LeetCode 3093](https://leetcode.com/problems/longest-common-suffix-queries/)

## Problem

For each query return the index of the word with the longest common suffix; ties go to the shortest, then earliest word.

## Example

```text
input:  ["abcd", "bcd", "xbcd"], ["cd", "bcd", "xyz"]
output: [1, 1, 1]
```

## Approach

Build a trie of **reversed** words where each node stores the best word passing through it.

## Complexity

- Time: O(total length)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
