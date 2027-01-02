# Find the Distance Value Between Two Arrays

**Difficulty:** Easy · **Source:** [LeetCode 1385](https://leetcode.com/problems/find-the-distance-value-between-two-arrays/)

## Problem

Count elements of `arr1` with nothing in `arr2` within distance `d`.

## Example

```text
input:  [4, 5, 8], [10, 9, 1, 8], 2
output: 2
```

## Approach

Sort `arr2` and binary search for the **first value at least `x - d`**.

## Complexity

- Time: O((n + m) log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
