# Widest Gap in an Ordered Assignment

**Difficulty:** Medium · **Source:** [LeetCode 4026](https://leetcode.com/problems/maximum-gap-between-stations/)

## Problem

Match the letters of `skill`, in order, to distinct positions of `station`. Maximise the largest distance between two consecutive chosen positions.

## Example

```text
input:  "aa", "aaaa"
output: 3
```

## Approach

For each split, put the left letters **as early** and the right letters **as late** as possible.

## Complexity

- Time: O(n + m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
