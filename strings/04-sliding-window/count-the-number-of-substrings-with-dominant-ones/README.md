# Substrings with Dominant Ones

**Difficulty:** Medium · **Source:** [LeetCode 3234](https://leetcode.com/problems/count-the-number-of-substrings-with-dominant-ones/)

## Problem

Count substrings where `ones >= zeros^2`.

## Example

```text
input:  "00011"
output: 5
```

## Approach

A valid substring has at most `sqrt(n)` zeros. For each start, walk zero by zero and count the valid ends between consecutive zeros with arithmetic.

## Complexity

- Time: O(n * sqrt(n))
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
