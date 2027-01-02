# Runs of Differing Characters

**Difficulty:** Medium · **Source:** [LeetCode 4106](https://leetcode.com/problems/find-mismatched-segments-between-two-strings/)

## Problem

For each maximal run of indices where two equal-length strings differ, return the two pieces.

## Example

```text
input:  "earth", "empty"
output: [["ar", "mp"], ["h", "y"]]
```

## Approach

Walk once; when a differing run starts, extend it to its end and slice both strings.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
