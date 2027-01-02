# Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold

**Difficulty:** Medium · **Source:** [LeetCode 1343](https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/)

## Problem

Count windows of size `k` with average at least `threshold`.

## Example

```text
input:  [2, 2, 2, 2, 5, 5, 5, 8], 3, 4
output: 3
```

## Approach

Slide the window and compare its sum with **`k * threshold`**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
