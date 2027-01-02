# Largest Values From Labels

**Difficulty:** Medium · **Source:** [LeetCode 1090](https://leetcode.com/problems/largest-values-from-labels/)

## Problem

Largest total of at most `numWanted` items with at most `useLimit` per label.

## Example

```text
input:  [5, 4, 3, 2, 1], [1, 1, 2, 2, 3], 3, 1
output: 9
```

## Approach

**Take values from largest down**, skipping labels already used up.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
