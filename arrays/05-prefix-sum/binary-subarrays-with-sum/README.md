# Binary Subarrays With Sum

**Difficulty:** Medium · **Source:** [LeetCode 930](https://leetcode.com/problems/binary-subarrays-with-sum/)

## Problem

Count subarrays of a binary array with sum `goal`.

## Example

```text
input:  [1, 0, 1, 0, 1], 2
output: 4
```

## Approach

Same as counting subarrays with a given sum: look up how many **prefixes equal `total - goal`**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
