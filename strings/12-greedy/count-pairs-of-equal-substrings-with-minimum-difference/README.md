# Closest-Ending Equal Substrings

**Difficulty:** Medium · **Source:** [LeetCode 1794](https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Among equal substrings `first[i..j]` and `second[a..b]`, count the choices that minimise `j - a`.

## Example

```text
input:  "abcd", "bccda"
output: 1
```

## Approach

Shrinking both to **one letter** only lowers `j - a`. So for each letter compare its first position in `first` with its last position in `second`.

## Complexity

- Time: O(n + m)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
