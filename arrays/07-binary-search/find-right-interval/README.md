# Find Right Interval

**Difficulty:** Medium · **Source:** [LeetCode 436](https://leetcode.com/problems/find-right-interval/)

## Problem

For each interval, the index of the interval with the smallest start at or after its end.

## Example

```text
input:  [[1, 2]]
output: [-1]
```

## Approach

Sort the starts once and **binary search** each end.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
