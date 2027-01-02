# Find Minimum Time to Finish All Jobs

**Difficulty:** Hard · **Source:** [LeetCode 1723](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/)

## Problem

Split jobs among `k` workers to minimise the busiest worker's time.

## Example

```text
input:  [3, 2, 3], 3
output: 3
```

## Approach

**Binary search the limit**, then backtrack placing large jobs first, skipping workers with identical loads.

## Complexity

- Time: exponential, well pruned
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
