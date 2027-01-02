# Maximize Points After Choosing K Tasks

**Difficulty:** Medium · **Source:** [LeetCode 3767](https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/)

## Problem

Best points when at least `k` tasks use the first technique.

## Example

```text
input:  [5, 2, 10], [10, 3, 8], 2
output: 22
```

## Approach

Start with technique two, then switch the **`k` best gains** and any other positive ones.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
