# Cyclically Rotating a Grid

**Difficulty:** Medium · **Source:** [LeetCode 1914](https://leetcode.com/problems/cyclically-rotating-a-grid/)

## Problem

Rotate every ring of a matrix counter-clockwise `k` times.

## Example

```text
input:  [[40, 10], [30, 20]], 1
output: [[10, 20], [40, 30]]
```

## Approach

**Unroll each ring** into a list, shift by `k` modulo its length, and write it back.

## Complexity

- Time: O(mn)
- Space: O(m + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
