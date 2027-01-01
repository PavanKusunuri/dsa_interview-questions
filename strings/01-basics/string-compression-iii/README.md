# String Compression III

**Difficulty:** Medium · **Source:** [LeetCode 3163](https://leetcode.com/problems/string-compression-iii/)

## Problem

Encode runs as `length` + `letter`, with each length at most 9.

## Example

```text
input:  "abcde"
output: "1a1b1c1d1e"
```

## Approach

Count up to 9 equal characters at a time.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
