# Continuous Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 2762](https://leetcode.com/problems/continuous-subarrays/)

## Problem

Count subarrays whose values all lie within 2 of each other.

## Example

```text
input:  [5, 4, 2, 4]
output: 8
```

## Approach

**Sliding window** with value counts; only a few distinct values can be inside.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
