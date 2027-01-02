# Random Point in Non-overlapping Rectangles

**Difficulty:** Medium · **Source:** [LeetCode 497](https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/)

## Problem

Pick a uniformly random integer point from a set of non-overlapping rectangles.

## Example

```text
operations: ["Solution", "pick", "pick"]
arguments:  [[[[4, 5, 4, 5]]], [], []]
results:    [null, [4, 5], [4, 5]]
```

## Approach

Choose a rectangle by **binary search over cumulative point counts**, then a point inside it.

## Complexity

- Time: O(log n) per pick
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
