# Longest Duplicate Substring

**Difficulty:** Hard · **Source:** [LeetCode 1044](https://leetcode.com/problems/longest-duplicate-substring/)

## Problem

Return the longest substring that occurs at least twice (overlaps allowed), or `""`.

## Example

```text
input:  "banana"
output: "ana"
```

## Approach

If a duplicate of length `L` exists, one exists for every smaller length, so **binary search on L**. For each length, look for a repeated window.

The code stores start indices by rolling hash and verifies matches, so collisions cannot give wrong answers.

## Complexity

- Time: O(n log n) expected
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
