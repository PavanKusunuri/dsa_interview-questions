# String with Odd Character Counts

**Difficulty:** Easy · **Source:** [LeetCode 1374](https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/)

## Problem

Return any string of length `n` in which every character occurs an odd number of times.

## Example

```text
input:  4
output: "aaab"
```

## Approach

If `n` is odd use one letter; otherwise `n - 1` of one letter plus a second letter.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
