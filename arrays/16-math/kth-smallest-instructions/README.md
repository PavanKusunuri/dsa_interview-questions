# Kth Smallest Instructions

**Difficulty:** Hard · **Source:** [LeetCode 1643](https://leetcode.com/problems/kth-smallest-instructions/)

## Problem

The `k`-th smallest string of right (H) and down (V) moves to a cell.

## Example

```text
input:  [2, 3], 1
output: "HHHVV"
```

## Approach

At each step, count the paths that **start with H**; if `k` exceeds that, take V and subtract.

## Complexity

- Time: O(r + c)
- Space: O(r + c)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
