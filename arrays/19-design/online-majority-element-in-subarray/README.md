# Online Majority Element In Subarray

**Difficulty:** Hard · **Source:** [LeetCode 1157](https://leetcode.com/problems/online-majority-element-in-subarray/)

## Problem

Find the element occurring at least `threshold` times in a subarray, where the threshold is over half.

## Example

```text
operations: ["MajorityChecker", "query", "query", "query"]
arguments:  [[[1, 1, 2, 2, 1, 1]], [0, 5, 4], [0, 3, 3], [2, 3, 2]]
results:    [null, 1, -1, 2]
```

## Approach

A majority is likely to be hit by chance: **sample random positions** and verify each with binary search over its occurrence list.

## Complexity

- Time: O(30 log n) per query, wrong with probability about 2^-30
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
