# Decremental String Concatenation

**Difficulty:** Medium · **Source:** [LeetCode 2746](https://leetcode.com/problems/decremental-string-concatenation/)

## Problem

Add words in order to either end; equal touching letters merge into one. Minimise the final length.

## Example

```text
input:  ["aa", "ab", "bc"]
output: 4
```

## Approach

Only the **first and last letters** of the result matter, so DP over that pair.

## Complexity

- Time: O(n * 26^2)
- Space: O(26^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
