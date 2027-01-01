# Distinct Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 115](https://leetcode.com/problems/distinct-subsequences/)

## Problem

Count the ways `t` appears as a subsequence of `s`.

## Example

```text
input:  "rabbbit", "rabbit"
output: 3
```

## Approach

`ways[j]` = number of ways to form the first `j` characters of `t`. For each character of `s`, extend every matching `j`. Update `j` from high to low so a character is used once.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
