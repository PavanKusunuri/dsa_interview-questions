# Substrings Containing All Three Characters

**Difficulty:** Medium · **Source:** [LeetCode 1358](https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/)

## Problem

`s` contains only `a`, `b`, `c`. Count the substrings that have at least one of each.

## Example

```text
input:  "abcabc"
output: 10
```

## Approach

For each end index, a substring is valid if it starts at or before the **earliest of the three last occurrences**. That gives `min(last) + 1` substrings (zero while some letter is unseen).

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
