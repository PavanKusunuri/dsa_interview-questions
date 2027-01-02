# Minimum Number of Work Sessions to Finish the Tasks

**Difficulty:** Medium · **Source:** [LeetCode 1986](https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/)

## Problem

Fewest work sessions to finish all tasks.

## Example

```text
input:  [1, 2, 3], 3
output: 2
```

## Approach

Bitmask DP storing the best **(sessions, time used in the last one)** for each set of done tasks.

## Complexity

- Time: O(n 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
