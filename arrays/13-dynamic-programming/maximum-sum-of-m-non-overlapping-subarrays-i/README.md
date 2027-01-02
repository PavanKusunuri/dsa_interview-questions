# Maximum Sum of M Non-Overlapping Subarrays I

**Difficulty:** Hard · **Source:** [LeetCode 3956](https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-i/)

## Problem

Best sum of at most `m` disjoint subarrays with bounded length (small input).

## Example

```text
input:  [4, 1, -5, 2], 2, 1, 3
output: 7
```

## Approach

One DP layer per subarray, with a **sliding-window maximum** over the possible starts.

## Complexity

- Time: O(nm)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
