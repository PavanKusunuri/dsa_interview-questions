# Largest Perimeter Triangle

**Difficulty:** Easy · **Source:** [LeetCode 976](https://leetcode.com/problems/largest-perimeter-triangle/)

## Problem

Largest perimeter of a triangle formed from three of the lengths, or 0.

## Example

```text
input:  [2, 1, 2]
output: 5
```

## Approach

Sort descending; the first **consecutive triple** that satisfies the triangle inequality is the best.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
