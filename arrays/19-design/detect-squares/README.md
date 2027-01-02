# Detect Squares

**Difficulty:** Medium · **Source:** [LeetCode 2013](https://leetcode.com/problems/detect-squares/)

## Problem

Count axis-aligned squares formed with a query point and stored points.

## Example

```text
operations: ["DetectSquares", "add", "add", "add", "count", "count", "add", "count"]
arguments:  [[], [[3, 10]], [[11, 2]], [[3, 2]], [[11, 10]], [[14, 8]], [[11, 2]], [[11, 10]]]
results:    [null, null, null, null, 1, 0, null, 2]
```

## Approach

Count points; for each stored point on the **diagonal** of the query, multiply the counts of the other two corners.

## Complexity

- Time: O(p) per count
- Space: O(p)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
