# Restore the Array From Adjacent Pairs

**Difficulty:** Medium · **Source:** [LeetCode 1743](https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/)

## Problem

Rebuild an array from its unordered adjacent pairs.

## Example

```text
input:  [[2, 1], [3, 4], [3, 2]]
output: [1, 2, 3, 4]   (other answers may also be valid)
```

## Approach

The ends have only one neighbour: **start at an end and walk**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
