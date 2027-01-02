# Count of Range Sum

**Difficulty:** Hard · **Source:** [LeetCode 327](https://leetcode.com/problems/count-of-range-sum/)

## Problem

Count subarrays whose sum lies in `[lower, upper]`.

## Example

```text
input:  [-2, 5, -1], -2, 2
output: 3
```

## Approach

On prefix sums, count pairs during **merge sort**: both halves are sorted, so the valid window only moves forward.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
