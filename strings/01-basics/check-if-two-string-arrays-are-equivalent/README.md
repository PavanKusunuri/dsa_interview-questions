# Check If Two String Arrays are Equivalent

**Difficulty:** Easy · **Source:** [LeetCode 1662](https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/)

## Problem

Do two arrays of strings spell the same string when concatenated?

## Example

```text
input:  ["ab", "c"], ["a", "bc"]
output: true
```

## Approach

Joining both is the simple answer. **Follow-up (O(1) space):** compare character streams lazily with generators.

## Complexity

- Time: O(n)
- Space: O(1) with generators

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
