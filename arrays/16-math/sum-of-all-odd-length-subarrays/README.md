# Sum of All Odd Length Subarrays

**Difficulty:** Easy · **Source:** [LeetCode 1588](https://leetcode.com/problems/sum-of-all-odd-length-subarrays/)

## Problem

Sum the elements of every odd-length subarray.

## Example

```text
input:  [1, 4, 2, 5, 3]
output: 58
```

## Approach

Count **how many odd-length subarrays contain each element**: half of all that do, rounded up.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
