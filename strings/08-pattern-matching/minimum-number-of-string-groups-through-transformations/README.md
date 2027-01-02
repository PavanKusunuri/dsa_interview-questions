# Group Words Equal under Two Independent Rotations

**Difficulty:** Hard · **Source:** [LeetCode 3999](https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/)

## Problem

Letters at even positions may be rotated among themselves, and so may those at odd positions. Count the groups of equivalent words.

## Example

```text
input:  ["ntgwz", "zwntg"]
output: 1
```

## Approach

Two words match when both halves match up to rotation. Replace each half by its **smallest rotation**, found in linear time with two competing start points, and count distinct pairs.

## Complexity

- Time: O(total length)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
