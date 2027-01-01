# Shifting Letters II

**Difficulty:** Medium · **Source:** [LeetCode 2381](https://leetcode.com/problems/shifting-letters-ii/)

## Problem

Apply many range shifts `[start, end, direction]` (1 forward, 0 backward).

## Example

```text
input:  "abc", [[0, 1, 0], [1, 2, 1], [0, 2, 1]]
output: "ace"
```

## Approach

A **difference array**: add `+1`/`-1` at the start and undo it after the end, then take a running sum. Each range costs O(1).

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
