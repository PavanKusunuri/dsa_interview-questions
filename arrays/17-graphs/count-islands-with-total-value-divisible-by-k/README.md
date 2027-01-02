# Count Islands With Total Value Divisible by K

**Difficulty:** Medium · **Source:** [LeetCode 3619](https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/)

## Problem

Count islands whose total value is divisible by `k`.

## Example

```text
input:  [[0, 2, 1, 0, 0], [0, 5, 0, 0, 5], [0, 0, 1, 0, 0], [0, 1, 4, 7, 0], [0, 2, 0, 0, 8]], 5
output: 2
```

## Approach

**Flood fill** each island and sum it.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
