# Minimum Length After Removing AB and CD

**Difficulty:** Easy · **Source:** [LeetCode 2696](https://leetcode.com/problems/minimum-string-length-after-removing-substrings/)

## Problem

Repeatedly remove `AB` or `CD`. Return the minimum length.

## Example

```text
input:  "ABFCACDB"
output: 2
```

## Approach

A stack: cancel whenever the top and the new character form `AB` or `CD`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
