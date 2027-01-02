# Count Hills and Valleys in an Array

**Difficulty:** Easy · **Source:** [LeetCode 2210](https://leetcode.com/problems/count-hills-and-valleys-in-an-array/)

## Problem

Count hills and valleys, treating equal neighbours as one.

## Example

```text
input:  [2, 4, 1, 1, 6, 5]
output: 3
```

## Approach

**Collapse repeats**, then look at each value with its two neighbours.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
