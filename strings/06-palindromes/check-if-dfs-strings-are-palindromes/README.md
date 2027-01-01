# Which Subtrees Read as Palindromes

**Difficulty:** Hard · **Source:** [LeetCode 3327](https://leetcode.com/problems/check-if-dfs-strings-are-palindromes/)

## Problem

A node's string is its children's strings in index order followed by its own letter. Is each node's string a palindrome?

## Example

```text
input:  [-1, 0, 0, 1, 1, 2], "aababa"
output: [true, true, false, true, true, true]
```

## Approach

One post-order walk produces a single string in which every subtree is a **contiguous piece**; **Manacher** then checks each piece in O(1).

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
