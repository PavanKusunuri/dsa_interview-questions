# Maximum Profit in Job Scheduling

**Difficulty:** Hard · **Source:** [LeetCode 1235](https://leetcode.com/problems/maximum-profit-in-job-scheduling/)

## Problem

Most profit from non-overlapping jobs.

## Example

```text
input:  [1, 2, 3, 3], [3, 4, 5, 6], [50, 10, 40, 70]
output: 120
```

## Approach

Sort by end time. For each job, **binary search** the last job that ends by its start, then take it or skip it.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
