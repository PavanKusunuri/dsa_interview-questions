# Lexicographically Smallest Equivalent String

**Difficulty:** Medium · **Source:** [LeetCode 1061](https://leetcode.com/problems/lexicographically-smallest-equivalent-string/)

## Problem

`s1[i]` and `s2[i]` are equivalent letters. Rewrite `base_str` with the smallest equivalents.

## Example

```text
input:  "parker", "morris", "parser"
output: "makkek"
```

## Approach

Union-Find over 26 letters, always making the **smaller** letter the root.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
