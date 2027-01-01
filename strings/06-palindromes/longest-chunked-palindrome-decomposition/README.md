# Longest Chunked Palindrome Decomposition

**Difficulty:** Hard · **Source:** [LeetCode 1147](https://leetcode.com/problems/longest-chunked-palindrome-decomposition/)

## Problem

Split `text` into the most chunks such that the sequence of chunks reads the same both ways.

## Example

```text
input:  "ghiabcdefhelloadamhelloabcdefghi"
output: 7
```

## Approach

Greedy: grow a prefix and a suffix together. As soon as they are equal, cut them off (2 chunks) and start again. Cutting at the earliest match is never worse.

## Complexity

- Time: O(n^2) with direct comparison; rolling hashes give O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
