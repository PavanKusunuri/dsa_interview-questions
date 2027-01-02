# Find Minimum Time to Finish All Jobs II

**Difficulty:** Medium · **Source:** [LeetCode 2323](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Give each worker exactly one job; `jobs[i]` takes `ceil(jobs[i] / workers[j])` days. Return the fewest days to finish all.

## Example

```text
input:  [5, 2, 4], [1, 7, 5]
output: 2
```

## Approach

**Sort both** and pair the longest job with the fastest worker.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
