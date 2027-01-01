# Reorganize String

**Difficulty:** Medium · **Source:** [LeetCode 767](https://leetcode.com/problems/reorganize-string/)

## Problem

Rearrange so that no two adjacent characters are equal, or return `""`.

## Example

```text
input:  "aab"
output: "aba"
```

## Approach

It is possible only if the most frequent letter appears at most `(n + 1) // 2` times. Then write letters, most frequent first, into positions `0, 2, 4, ...` and then `1, 3, 5, ...`.

## Complexity

- Time: O(n + k log k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
