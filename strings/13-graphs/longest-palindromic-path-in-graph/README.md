# Longest Palindromic Path in a Graph

**Difficulty:** Hard · **Source:** [LeetCode 3615](https://leetcode.com/problems/longest-palindromic-path-in-graph/)

## Problem

Nodes carry letters (at most 14 nodes). Find the longest simple path that reads as a palindrome.

## Example

```text
input:  3, [[0, 1], [1, 2]], "aba"
output: 3
```

## Approach

Grow palindromes from the middle: the state is `(left end, right end, visited set)`, and both ends extend to unvisited neighbours with **equal letters**.

## Complexity

- Time: O(2^n * n^2 * deg^2)
- Space: O(2^n * n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
