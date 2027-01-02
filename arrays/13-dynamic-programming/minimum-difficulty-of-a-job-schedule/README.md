# Minimum Difficulty of a Job Schedule

**Difficulty:** Hard · **Source:** [LeetCode 1335](https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/)

## Problem

Split jobs in order into `d` days, minimising the sum of each day's hardest job.

## Example

```text
input:  [6, 5, 4, 3, 2, 1], 2
output: 7
```

## Approach

DP over days; for each end scan backwards, tracking the **maximum of the last day**.

## Complexity

- Time: O(d n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
