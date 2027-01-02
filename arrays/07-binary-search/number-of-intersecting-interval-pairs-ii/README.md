# Number of Intersecting Interval Pairs II

**Difficulty:** Medium · **Source:** [LeetCode 4057](https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/)

## Problem

Count intersecting pairs of intervals (large input).

## Example

```text
input:  [[1, 2], [2, 3], [3, 4]]
output: 2
```

## Approach

Subtract the pairs where one **ends before the other starts**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
