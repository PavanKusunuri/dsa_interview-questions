# Sort Characters By Frequency

**Difficulty:** Medium · **Source:** [LeetCode 451](https://leetcode.com/problems/sort-characters-by-frequency/)

## Problem

Rearrange `s` so characters appear in decreasing order of frequency, with equal characters adjacent.

## Example

```text
input:  "tree"
output: "eert"
```

## Approach

Count, sort the distinct characters by count, and repeat each one. Ties are broken by character here to keep the output deterministic.

**O(n) variant:** bucket characters by count (`buckets[count]`) and read the buckets from high to low.

## Complexity

- Time: O(n + k log k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
