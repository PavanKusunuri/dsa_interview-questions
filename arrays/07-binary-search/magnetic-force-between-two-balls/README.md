# Magnetic Force Between Two Balls

**Difficulty:** Medium · **Source:** [LeetCode 1552](https://leetcode.com/problems/magnetic-force-between-two-balls/)

## Problem

Place `m` balls into baskets so that the closest two are as far apart as possible.

## Example

```text
input:  [1, 2, 3, 4, 7], 3
output: 3
```

## Approach

**Binary search the gap**; greedily drop a ball whenever the gap since the last one is large enough.

## Complexity

- Time: O(n log n + n log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
