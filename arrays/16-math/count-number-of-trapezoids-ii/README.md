# Count Number of Trapezoids II

**Difficulty:** Hard · **Source:** [LeetCode 3625](https://leetcode.com/problems/count-number-of-trapezoids-ii/)

## Problem

Count all trapezoids formed by the points.

## Example

```text
input:  [[-3, 2], [3, 0], [2, 3], [3, 2], [2, -3]]
output: 2
```

## Approach

Pair **parallel segments on different lines**, then subtract parallelograms, found by shared midpoints.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
