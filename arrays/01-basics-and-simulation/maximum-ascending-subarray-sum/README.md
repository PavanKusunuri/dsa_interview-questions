# Maximum Ascending Subarray Sum

**Difficulty:** Easy · **Source:** [LeetCode 1800](https://leetcode.com/problems/maximum-ascending-subarray-sum/)

## Problem

Largest sum of a strictly increasing subarray.

## Example

```text
input:  [10, 20, 30, 5, 10, 50]
output: 65
```

## Approach

Keep a **running sum**, restarting when the sequence stops rising.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
