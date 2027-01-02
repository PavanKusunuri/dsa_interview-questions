# K Closest Points to Origin

**Difficulty:** Medium · **Source:** [LeetCode 973](https://leetcode.com/problems/k-closest-points-to-origin/)

## Problem

The `k` points closest to the origin.

## Example

```text
input:  [[1, 3], [-2, 2]], 1
output: [[-2, 2]]
```

## Approach

**Sort by squared distance**; no square roots are needed.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
