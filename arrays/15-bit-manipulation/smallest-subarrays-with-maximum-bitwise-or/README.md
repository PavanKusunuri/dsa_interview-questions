# Smallest Subarrays With Maximum Bitwise OR

**Difficulty:** Medium · **Source:** [LeetCode 2411](https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/)

## Problem

Shortest subarray from each start that reaches the largest possible OR.

## Example

```text
input:  [1, 0, 2, 1, 3]
output: [3, 3, 2, 2, 1]
```

## Approach

Scan backwards remembering the **nearest position of every bit**.

## Complexity

- Time: O(31 n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
