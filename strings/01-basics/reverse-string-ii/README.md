# Reverse String II

**Difficulty:** Easy · **Source:** [LeetCode 541](https://leetcode.com/problems/reverse-string-ii/)

## Problem

For every block of `2k` characters in `s`, reverse the first `k`. If fewer than `k` characters remain, reverse all of them.

## Example

```text
input:  "abcdefg", 2
output: "bacdfeg"
```

## Approach

Jump through the string in steps of `2k` and reverse the slice `[i, i + k)`. Slicing past the end is safe, which handles both leftover cases with no extra code.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
