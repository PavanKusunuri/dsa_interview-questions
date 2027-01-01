# Wildcard Matching

**Difficulty:** Hard · **Source:** [LeetCode 44](https://leetcode.com/problems/wildcard-matching/)

## Problem

`?` matches one character and `*` matches any sequence. Does the pattern match the whole string?

## Example

```text
input:  "aa", "a"
output: false
```

## Approach

Greedy with backtracking to the **most recent star**: remember where the star was and how much of `s` it has absorbed. On a mismatch, let that star absorb one more character.

## Complexity

- Time: O(n * m) worst case, close to linear in practice
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
