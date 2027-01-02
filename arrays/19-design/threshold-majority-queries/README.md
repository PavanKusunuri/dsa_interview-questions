# Threshold Majority Queries

**Difficulty:** Hard · **Source:** [LeetCode 3636](https://leetcode.com/problems/threshold-majority-queries/)

## Problem

Most frequent value in each range if it occurs often enough.

## Example

```text
input:  [1, 1, 2, 2, 1, 1], [[0, 5, 4], [0, 3, 3], [2, 3, 2]]
output: [1, -1, 2]
```

## Approach

**Mo's algorithm without removals**: extend right within a left block, and add the left part temporarily.

## Complexity

- Time: O((n + q) sqrt(n))
- Space: O(n + q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
