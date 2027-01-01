# Largest Piece from All Splits

**Difficulty:** Medium · **Source:** [LeetCode 3403](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/)

## Problem

Over all ways to split `word` into `num_friends` non-empty parts, find the largest part.

## Example

```text
input:  "dbca", 2
output: "dbc"
```

## Approach

A part can be at most `n - num_friends + 1` long, and longer is better, so try that length from every start.

## Complexity

- Time: O(n * L)
- Space: O(L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
