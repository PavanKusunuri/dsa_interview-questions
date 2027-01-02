# Range Frequency Queries

**Difficulty:** Medium · **Source:** [LeetCode 2080](https://leetcode.com/problems/range-frequency-queries/)

## Problem

Count occurrences of a value within a subarray.

## Example

```text
operations: ["RangeFreqQuery", "query", "query"]
arguments:  [[[12, 33, 4, 56, 22, 2, 34, 33, 22, 12, 34, 56]], [1, 2, 4], [0, 11, 33]]
results:    [null, 1, 2]
```

## Approach

Store each value's **sorted positions** and binary search the range.

## Complexity

- Time: O(log n) per query
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
