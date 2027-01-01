# Minimum Flips to Alternate, with Rotations

**Difficulty:** Medium · **Source:** [LeetCode 1888](https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/)

## Problem

You may rotate the string freely at no cost, and flip bits at a cost of 1. Make it alternate.

## Example

```text
input:  "111000"
output: 2
```

## Approach

Every rotation is a window of length `n` in `s + s`. Slide it, counting mismatches against `0101...`; the other pattern costs `n` minus that.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
