# Count Number of Trapezoids I

**Difficulty:** Medium · **Source:** [LeetCode 3623](https://leetcode.com/problems/count-number-of-trapezoids-i/)

## Problem

Count trapezoids with a pair of horizontal sides.

## Example

```text
input:  [[1, 0], [2, 0], [3, 0], [2, 2], [3, 2]]
output: 3
```

## Approach

Each row offers **C(count, 2) segments**; pair segments from different rows.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
