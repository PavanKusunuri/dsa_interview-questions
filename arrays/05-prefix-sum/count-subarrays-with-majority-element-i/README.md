# Count Subarrays With Majority Element I

**Difficulty:** Medium · **Source:** [LeetCode 3737](https://leetcode.com/problems/count-subarrays-with-majority-element-i/)

## Problem

Count subarrays where `target` is the majority (small input).

## Example

```text
input:  [1, 2, 2, 3], 2
output: 5
```

## Approach

Score +1 for the target and -1 otherwise; **check every start** for positive sums.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
