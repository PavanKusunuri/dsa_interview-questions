# Count Number of Nice Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 1248](https://leetcode.com/problems/count-number-of-nice-subarrays/)

## Problem

Count subarrays containing exactly `k` odd numbers.

## Example

```text
input:  [1, 1, 2, 1, 1], 3
output: 2
```

## Approach

The running count of odd numbers is a prefix sum; look up **`odds - k`**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
