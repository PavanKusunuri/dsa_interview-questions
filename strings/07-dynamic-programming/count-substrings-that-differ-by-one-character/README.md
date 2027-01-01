# Substrings That Differ by One Character

**Difficulty:** Medium · **Source:** [LeetCode 1638](https://leetcode.com/problems/count-substrings-that-differ-by-one-character/)

## Problem

Count pairs (substring of `s`, substring of `t`) that differ in exactly one position.

## Example

```text
input:  "aba", "baba"
output: 6
```

## Approach

Walk every **diagonal** alignment. At each step, the number of valid pairs ending here equals the distance back to the previous mismatch before the latest one.

## Complexity

- Time: O(n * m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
