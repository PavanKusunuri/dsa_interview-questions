# Repeated String Match

**Difficulty:** Medium · **Source:** [LeetCode 686](https://leetcode.com/problems/repeated-string-match/)

## Problem

How many times must `a` be repeated so that `b` is a substring? Return -1 if impossible.

## Example

```text
input:  "abcd", "cdabcdab"
output: 3
```

## Approach

Repeat `a` until it is at least as long as `b`. If `b` is not found there, one more copy covers every possible starting offset. Beyond that it can never appear.

## Complexity

- Time: O(n + m) with a linear search
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
