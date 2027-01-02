# Longest Consecutive Sequence

**Difficulty:** Medium · **Source:** [LeetCode 128](https://leetcode.com/problems/longest-consecutive-sequence/)

## Problem

Length of the longest run of consecutive integers in an unsorted array, in linear time.

## Example

```text
input:  [100, 4, 200, 1, 3, 2]
output: 4
```

## Approach

Put the values in a set and count upward only from values whose **predecessor is missing**, so each run is walked once.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
