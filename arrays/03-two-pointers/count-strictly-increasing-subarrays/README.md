# Count Strictly Increasing Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 2393](https://leetcode.com/problems/count-strictly-increasing-subarrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count strictly increasing subarrays.

## Example

```text
input:  [1, 3, 5, 4, 4, 6]
output: 10
```

## Approach

Each element ends as many as the **length of the run** ending there.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
