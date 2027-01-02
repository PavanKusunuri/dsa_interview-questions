# Number of Integers With Popcount-Depth Equal to K II

**Difficulty:** Hard · **Source:** [LeetCode 3624](https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/)

## Problem

Count numbers of a given popcount depth in a range, with updates.

## Example

```text
input:  [2, 4], [[1, 0, 1, 1], [2, 1, 1], [1, 0, 1, 0]]
output: [2, 1]
```

## Approach

Depth is at most 5, so keep **one Fenwick tree per depth**.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
