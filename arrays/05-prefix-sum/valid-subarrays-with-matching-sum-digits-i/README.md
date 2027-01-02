# Valid Subarrays With Matching Sum Digits I

**Difficulty:** Medium · **Source:** [LeetCode 3969](https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/)

## Problem

Count subarrays whose sum starts and ends with a given digit.

## Example

```text
input:  [1, 100, 1], 1
output: 4
```

## Approach

**Enumerate all sums** and test the last digit before the first.

## Complexity

- Time: O(n^2 log S)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
