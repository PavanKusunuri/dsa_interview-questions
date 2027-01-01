# Substrings Representing 1 to N

**Difficulty:** Medium · **Source:** [LeetCode 1016](https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/)

## Problem

Does `s` contain the binary form of every integer from 1 to `n`?

## Example

```text
input:  "0110", 3
output: true
```

## Approach

Only the upper half needs checking: if `2k` appears then its prefix `k` does too. The loop stops at the first missing value, so a huge `n` fails fast.

## Complexity

- Time: O(len(s) * min(n, len(s) * 30))
- Space: O(30)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
