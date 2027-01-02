# Find a Value of a Mysterious Function Closest to Target

**Difficulty:** Hard · **Source:** [LeetCode 1521](https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/)

## Problem

Closest the AND of any subarray can get to the target.

## Example

```text
input:  [9, 12, 3, 7, 15], 5
output: 2
```

## Approach

The ANDs of subarrays ending at one index take only about **20 distinct values**; carry that set forward.

## Complexity

- Time: O(20 n)
- Space: O(20)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
