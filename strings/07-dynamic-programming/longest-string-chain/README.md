# Longest String Chain

**Difficulty:** Medium · **Source:** [LeetCode 1048](https://leetcode.com/problems/longest-string-chain/)

## Problem

A word precedes another if inserting one letter into it gives the other. Find the longest chain.

## Example

```text
input:  ["a", "b", "ba", "bca", "bda", "bdca"]
output: 4
```

## Approach

Process words by increasing length. The best chain ending at a word is 1 plus the best among all words made by deleting one of its letters.

## Complexity

- Time: O(n log n + n * L^2)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
