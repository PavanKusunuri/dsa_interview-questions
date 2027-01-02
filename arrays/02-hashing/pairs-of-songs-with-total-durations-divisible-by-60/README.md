# Pairs of Songs With Total Durations Divisible by 60

**Difficulty:** Medium · **Source:** [LeetCode 1010](https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/)

## Problem

Count pairs of songs whose total length is divisible by 60.

## Example

```text
input:  [30, 20, 150, 100, 40]
output: 3
```

## Approach

Count **remainders seen so far** and look up the complement.

## Complexity

- Time: O(n)
- Space: O(60)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
