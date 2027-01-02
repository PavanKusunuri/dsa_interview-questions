# Partition Array Such That Maximum Difference Is K

**Difficulty:** Medium · **Source:** [LeetCode 2294](https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/)

## Problem

Fewest groups whose max and min differ by at most `k`.

## Example

```text
input:  [3, 6, 1, 2, 5], 2
output: 2
```

## Approach

Sort and **open a new group** when a value is too far from the group's smallest.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
