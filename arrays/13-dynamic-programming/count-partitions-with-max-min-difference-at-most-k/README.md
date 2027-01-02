# Count Partitions With Max-Min Difference at Most K

**Difficulty:** Medium · **Source:** [LeetCode 3578](https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/)

## Problem

Count ways to split an array so every part's max and min differ by at most `k`.

## Example

```text
input:  [9, 4, 1, 3, 7], 4
output: 6
```

## Approach

A **sliding window with min and max deques** gives the valid last parts; prefix sums add up their counts.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
