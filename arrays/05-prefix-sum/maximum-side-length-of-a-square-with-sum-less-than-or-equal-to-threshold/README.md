# Maximum Side Length of a Square with Sum Less than or Equal to Threshold

**Difficulty:** Medium · **Source:** [LeetCode 1292](https://leetcode.com/problems/maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/)

## Problem

Largest square whose sum is at most the threshold.

## Example

```text
input:  [[1, 1, 3, 2, 4, 3, 2], [1, 1, 3, 2, 4, 3, 2], [1, 1, 3, 2, 4, 3, 2]], 4
output: 2
```

## Approach

With **2D prefix sums**, only ever test a side one larger than the best so far.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
