# K-diff Pairs in an Array

**Difficulty:** Medium · **Source:** [LeetCode 532](https://leetcode.com/problems/k-diff-pairs-in-an-array/)

## Problem

Count distinct value pairs that differ by exactly `k`.

## Example

```text
input:  [3, 1, 4, 1, 5], 2
output: 2
```

## Approach

Count values: for `k = 0` need **two copies**, otherwise check that `x + k` exists.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
