# Scramble String

**Difficulty:** Hard · **Source:** [LeetCode 87](https://leetcode.com/problems/scramble-string/)

## Problem

A string may be recursively split in two and the halves swapped. Is `s2` a scramble of `s1`?

## Example

```text
input:  "great", "rgeat"
output: true
```

## Approach

For each split point, check both cases: halves kept in place, or swapped. Memoise on the pair and prune when letter counts differ.

## Complexity

- Time: O(n^4)
- Space: O(n^3)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
