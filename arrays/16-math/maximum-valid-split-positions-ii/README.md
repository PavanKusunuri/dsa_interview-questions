# Maximum Valid Split Positions II

**Difficulty:** Hard · **Source:** [LeetCode 4037](https://leetcode.com/problems/maximum-valid-split-positions-ii/)

## Problem

Most equal-GCD split points after removing at most one element (large input).

## Example

```text
input:  [10, 30, 15, 10]
output: 2
```

## Approach

Only removing an element where a **prefix or suffix GCD drops** can help, and there are few of those.

## Complexity

- Time: O(n log^2 V)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
