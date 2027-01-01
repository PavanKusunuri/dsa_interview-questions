# Groups of Special-Equivalent Strings

**Difficulty:** Medium · **Source:** [LeetCode 893](https://leetcode.com/problems/groups-of-special-equivalent-strings/)

## Problem

You may swap characters at even positions among themselves, and likewise odd positions. Count the distinct groups.

## Example

```text
input:  ["abcd", "cdab", "cbad", "xyzz", "zzxy", "zzyx"]
output: 3
```

## Approach

The signature is the sorted even-position letters plus the sorted odd-position letters.

## Complexity

- Time: O(n * L log L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
