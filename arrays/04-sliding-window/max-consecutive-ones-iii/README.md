# Max Consecutive Ones III

**Difficulty:** Medium · **Source:** [LeetCode 1004](https://leetcode.com/problems/max-consecutive-ones-iii/)

## Problem

Longest run of ones if you may flip at most `k` zeroes.

## Example

```text
input:  [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2
output: 6
```

## Approach

Keep a window holding **at most `k` zeroes**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
