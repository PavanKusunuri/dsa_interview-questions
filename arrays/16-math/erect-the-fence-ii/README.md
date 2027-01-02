# Erect the Fence II

**Difficulty:** Hard · **Source:** [LeetCode 1924](https://leetcode.com/problems/erect-the-fence-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return `[x, y, r]`: the smallest circle enclosing all the trees.

## Example

```text
input:  [[1, 1], [2, 2], [2, 0], [2, 4], [3, 3], [4, 2]]
output: [2.0, 2.0, 2.0]
```

## Approach

**Welzl's incremental method**: when a point falls outside, rebuild the circle with it on the boundary.

## Complexity

- Time: O(n) expected
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
