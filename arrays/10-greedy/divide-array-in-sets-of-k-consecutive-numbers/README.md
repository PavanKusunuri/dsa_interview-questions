# Divide Array in Sets of K Consecutive Numbers

**Difficulty:** Medium · **Source:** [LeetCode 1296](https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/)

## Problem

Can the array be split into groups of `k` consecutive values?

## Example

```text
input:  [1, 2, 3, 3, 4, 4, 5, 6], 4
output: true
```

## Approach

The **smallest remaining value** must start a group.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
