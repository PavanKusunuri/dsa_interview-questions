# Bitwise ORs of Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 898](https://leetcode.com/problems/bitwise-ors-of-subarrays/)

## Problem

Count distinct values of the OR of any subarray.

## Example

```text
input:  [0]
output: 1
```

## Approach

Keep the set of ORs of **subarrays ending here**; it has at most about 30 values.

## Complexity

- Time: O(30 n)
- Space: O(30 n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
