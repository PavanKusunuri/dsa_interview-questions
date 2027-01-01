# Substrings with Equal 0s, 1s and 2s

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Count substrings that contain the same number of `0`, `1` and `2`.

## Example

```text
input:  "0102010"
output: 2
```

## Approach

A substring qualifies when the pair `(zeros - ones, ones - twos)` is the **same** at both of its ends, so count equal prefix pairs.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
