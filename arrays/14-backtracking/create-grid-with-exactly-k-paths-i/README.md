# Create Grid With Exactly K Paths I

**Difficulty:** Medium · **Source:** [LeetCode 3988](https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/)

## Problem

Build a grid with exactly `k` right/down paths (any valid grid is accepted on LeetCode).

## Example

```text
input:  1, 1, 1
output: ["."]
```

## Approach

Carve a **small block with exactly `k` paths**, then a single corridor to the exit.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
