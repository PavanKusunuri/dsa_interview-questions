# Describe the Painting

**Difficulty:** Medium · **Source:** [LeetCode 1943](https://leetcode.com/problems/describe-the-painting/)

## Problem

Describe overlapping painted segments as disjoint ones with summed colours.

## Example

```text
input:  [[1, 4, 5], [4, 7, 7], [1, 7, 9]]
output: [[1, 4, 14], [4, 7, 16]]
```

## Approach

**Sweep over endpoints**, keeping the running colour sum; each gap with a positive sum is a segment.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
