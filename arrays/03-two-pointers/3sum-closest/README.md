# 3Sum Closest

**Difficulty:** Medium · **Source:** [LeetCode 16](https://leetcode.com/problems/3sum-closest/)

## Problem

Find three numbers whose sum is closest to `target`.

## Example

```text
input:  [-1, 2, 1, -4], 1
output: 2
```

## Approach

Sort, fix one, and move two pointers **toward the target**, remembering the best sum.

## Complexity

- Time: O(n^2)
- Space: O(1) besides sorting

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
