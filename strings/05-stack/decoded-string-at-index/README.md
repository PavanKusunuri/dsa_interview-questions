# Decoded String at Index

**Difficulty:** Medium · **Source:** [LeetCode 880](https://leetcode.com/problems/decoded-string-at-index/)

## Problem

In the encoding, a digit `d` repeats everything so far `d` times. Return the `k`-th letter (1-based) of the decoded text without building it.

## Example

```text
input:  "leet2code3", 10
output: "o"
```

## Approach

First compute the decoded length. Then walk backwards, **shrinking** the length: a digit divides it (and `k` is taken modulo it); a letter that sits exactly at position `k` is the answer.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
