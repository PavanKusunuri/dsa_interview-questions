# Count Lattice Points Inside a Circle

**Difficulty:** Medium · **Source:** [LeetCode 2249](https://leetcode.com/problems/count-lattice-points-inside-a-circle/)

## Problem

Integer points lying inside at least one circle.

## Example

```text
input:  [[2, 2, 1]]
output: 5
```

## Approach

For every column of each circle, add the **vertical span** of points to a set.

## Complexity

- Time: O(n r^2)
- Space: O(points)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
