# 4Sum II

**Difficulty:** Medium · **Source:** [LeetCode 454](https://leetcode.com/problems/4sum-ii/)

## Problem

Count index tuples, one from each of four arrays, that sum to zero.

## Example

```text
input:  [1, 2], [-2, -1], [-1, 2], [0, 2]
output: 2
```

## Approach

**Meet in the middle:** count all sums of the first two arrays, then look up the negation of each sum of the last two.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
