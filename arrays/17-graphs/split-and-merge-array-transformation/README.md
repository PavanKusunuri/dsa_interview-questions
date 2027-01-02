# Split and Merge Array Transformation

**Difficulty:** Medium · **Source:** [LeetCode 3690](https://leetcode.com/problems/split-and-merge-array-transformation/)

## Problem

Fewest block moves turning one array into another.

## Example

```text
input:  [3, 1, 2], [1, 2, 3]
output: 1
```

## Approach

The arrays are tiny: **BFS over all arrangements**.

## Complexity

- Time: O(n! n^3)
- Space: O(n!)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
