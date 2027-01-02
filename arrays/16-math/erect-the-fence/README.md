# Erect the Fence

**Difficulty:** Hard · **Source:** [LeetCode 587](https://leetcode.com/problems/erect-the-fence/)

## Problem

Return all points lying on the convex hull, including those along its edges.

## Example

```text
input:  [[1, 1], [2, 2], [2, 0], [2, 4], [3, 3], [4, 2]]
output: [[1, 1], [2, 0], [4, 2], [3, 3], [2, 4]]
```

## Approach

**Monotone chain:** build the lower and upper hulls from sorted points, popping only on a strict clockwise turn so collinear points stay.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
