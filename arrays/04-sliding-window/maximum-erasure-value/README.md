# Maximum Erasure Value

**Difficulty:** Medium · **Source:** [LeetCode 1695](https://leetcode.com/problems/maximum-erasure-value/)

## Problem

Largest sum of a subarray with all values different.

## Example

```text
input:  [4, 2, 4, 5, 6]
output: 17
```

## Approach

A sliding window that **drops from the left** until the new value is not inside.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
