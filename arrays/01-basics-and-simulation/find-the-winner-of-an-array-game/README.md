# Find the Winner of an Array Game

**Difficulty:** Medium · **Source:** [LeetCode 1535](https://leetcode.com/problems/find-the-winner-of-an-array-game/)

## Problem

Which number first wins `k` rounds in a row?

## Example

```text
input:  [2, 1, 3, 5, 4, 6, 7], 2
output: 5
```

## Approach

Scan once: after the maximum is reached it **wins forever**, so no queue is needed.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
