# Compare Version Numbers

**Difficulty:** Medium · **Source:** [LeetCode 165](https://leetcode.com/problems/compare-version-numbers/)

## Problem

Compare dotted versions: return -1, 0 or 1. Missing parts count as zero and leading zeros are ignored.

## Example

```text
input:  "1.2", "1.10"
output: -1
```

## Approach

Split on dots and compare integers pairwise up to the longer length.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
