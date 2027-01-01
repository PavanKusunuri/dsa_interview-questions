# Substrings with a Letter Repeated K Times

**Difficulty:** Medium · **Source:** [LeetCode 3325](https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/)

## Problem

Count substrings in which some letter occurs at least `k` times.

## Example

```text
input:  "abacb", 2
output: 4
```

## Approach

Keep the window just short of qualifying; every start left of it gives a valid substring.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
