# Number of Ways to Assign Edge Weights II

**Difficulty:** Hard · **Source:** [LeetCode 3559](https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-ii/)

## Problem

Count 1/2 weightings that give a tree path an odd total.

## Example

```text
input:  [[1, 2]], [[1, 1], [1, 2]]
output: [0, 1]
```

## Approach

With path length `L`, half of the choices are odd: **2^(L-1)**, or 0 when `L = 0`.

## Complexity

- Time: O((n + q) log n)
- Space: O(n log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
