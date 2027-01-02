# Maximum Frequency of an Element After Performing Operations I

**Difficulty:** Medium · **Source:** [LeetCode 3346](https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-i/)

## Problem

Highest frequency after adjusting some elements by at most `k` (small values).

## Example

```text
input:  [1, 4, 5], 1, 2
output: 2
```

## Approach

For a target, count elements within `k`, but **at most `numOperations` of them can be changed**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
