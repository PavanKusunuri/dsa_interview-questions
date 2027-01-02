# Queries on Number of Points Inside a Circle

**Difficulty:** Medium · **Source:** [LeetCode 1828](https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/)

## Problem

Count the points inside each query circle.

## Example

```text
input:  [[1, 3], [3, 3], [5, 3], [2, 2]], [[2, 3, 1], [4, 3, 1], [1, 1, 2]]
output: [3, 2, 2]
```

## Approach

The limits are small: **test every point** using squared distances.

## Complexity

- Time: O(nq)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
