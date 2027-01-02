# Make Sum Divisible by P

**Difficulty:** Medium · **Source:** [LeetCode 1590](https://leetcode.com/problems/make-sum-divisible-by-p/)

## Problem

Shortest subarray to remove so the remaining sum is divisible by `p`.

## Example

```text
input:  [3, 1, 4, 2], 6
output: 1
```

## Approach

Find the shortest subarray whose sum has the **same remainder as the total**, using the last index of each prefix remainder.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
