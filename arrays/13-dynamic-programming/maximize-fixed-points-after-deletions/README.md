# Maximize Fixed Points After Deletions

**Difficulty:** Hard · **Source:** [LeetCode 3920](https://leetcode.com/problems/maximize-fixed-points-after-deletions/)

## Problem

Most elements equal to their index after deletions.

## Example

```text
input:  [0, 2, 1]
output: 2
```

## Approach

An element needs `i - v` deletions before it: a **longest increasing chain** in (deletions, value).

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
