# Create Sorted Array through Instructions

**Difficulty:** Hard · **Source:** [LeetCode 1649](https://leetcode.com/problems/create-sorted-array-through-instructions/)

## Problem

Total cost of inserting values, each costing the smaller of the counts below and above it.

## Example

```text
input:  [1, 5, 6, 2]
output: 1
```

## Approach

A **Fenwick tree of value counts** answers both counts before each insertion.

## Complexity

- Time: O(n log max)
- Space: O(max)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
