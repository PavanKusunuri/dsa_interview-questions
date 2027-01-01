# Shortest Length after Removing Triples

**Difficulty:** Medium · **Source:** [LeetCode 3223](https://leetcode.com/problems/minimum-length-of-string-after-operations/)

## Problem

If a letter appears on both sides of an equal letter, remove the closest one on each side. Find the shortest length.

## Example

```text
input:  "abaacbcbb"
output: 5
```

## Approach

Each operation removes two copies of one letter, so a count ends at **1 if odd, 2 if even**.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
