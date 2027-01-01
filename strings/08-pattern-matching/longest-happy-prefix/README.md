# Longest Happy Prefix

**Difficulty:** Hard · **Source:** [LeetCode 1392](https://leetcode.com/problems/longest-happy-prefix/)

## Problem

Return the longest proper prefix of `s` that is also a suffix.

## Example

```text
input:  "level"
output: "l"
```

## Approach

This is exactly the last entry of the **KMP failure function**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
