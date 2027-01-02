# Minimum Score by Changing Two Elements

**Difficulty:** Medium · **Source:** [LeetCode 2567](https://leetcode.com/problems/minimum-score-by-changing-two-elements/)

## Problem

Smallest score (max gap plus min gap) after changing two elements.

## Example

```text
input:  [1, 4, 7, 8, 5]
output: 3
```

## Approach

The minimum gap can be made zero; remove **two extremes** to shrink the range.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
