# Pairs That Concatenate to Target

**Difficulty:** Medium · **Source:** [LeetCode 2023](https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/)

## Problem

Count ordered pairs of different indices whose concatenation equals `target`.

## Example

```text
input:  ["777", "7", "77", "77"], "7777"
output: 4
```

## Approach

For every split of `target`, multiply the counts of the two halves, not pairing an item with itself.

## Complexity

- Time: O(n * L + L^2)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
