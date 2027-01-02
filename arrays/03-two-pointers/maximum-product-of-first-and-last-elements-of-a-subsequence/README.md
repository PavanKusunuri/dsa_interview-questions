# Maximum Product of First and Last Elements of a Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 3584](https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/)

## Problem

Largest product of the first and last elements of a subsequence of size `m`.

## Example

```text
input:  [-1, -9, 2, 3, -2, -3, 1], 1
output: 81
```

## Approach

For each last element keep the **largest and smallest first element** far enough back.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
