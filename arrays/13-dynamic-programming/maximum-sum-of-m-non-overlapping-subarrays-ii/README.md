# Maximum Sum of M Non-Overlapping Subarrays II

**Difficulty:** Hard · **Source:** [LeetCode 3957](https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/)

## Problem

Best sum of at most `m` disjoint subarrays with bounded length (large input).

## Example

```text
input:  [4, 1, -5, 2], 2, 1, 3
output: 7
```

## Approach

The best total is concave in the count: **charge a penalty per subarray** and binary search it.

## Complexity

- Time: O(n log S)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
