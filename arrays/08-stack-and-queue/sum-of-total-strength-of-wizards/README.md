# Sum of Total Strength of Wizards

**Difficulty:** Hard · **Source:** [LeetCode 2281](https://leetcode.com/problems/sum-of-total-strength-of-wizards/)

## Problem

Sum over all subarrays of (minimum times sum).

## Example

```text
input:  [1, 3, 1, 2]
output: 44
```

## Approach

A **monotonic stack** finds where each element is the minimum; **prefix sums of prefix sums** total those subarray sums at once.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
