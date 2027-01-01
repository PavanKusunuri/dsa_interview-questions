# Append Characters to Make Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 2486](https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/)

## Problem

Find the minimum number of characters to append to `s` so that `t` becomes a subsequence of it.

## Example

```text
input:  "coaching", "coding"
output: 4
```

## Approach

Greedily match as long a prefix of `t` inside `s` as possible. Whatever is left must be appended.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
