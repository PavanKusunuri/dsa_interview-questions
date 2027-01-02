# Count Non-Decreasing Subarrays After K Operations

**Difficulty:** Hard · **Source:** [LeetCode 3420](https://leetcode.com/problems/count-non-decreasing-subarrays-after-k-operations/)

## Problem

Count subarrays that can be made non-decreasing with at most `k` increments.

## Example

```text
input:  [6, 3, 1, 2, 4, 4], 7
output: 17
```

## Approach

Extend windows **leftwards**, keeping a monotonic deque of prefix maxima; shrink from the right when over budget.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
