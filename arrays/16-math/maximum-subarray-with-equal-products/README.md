# Maximum Subarray With Equal Products

**Difficulty:** Easy · **Source:** [LeetCode 3411](https://leetcode.com/problems/maximum-subarray-with-equal-products/)

## Problem

Longest subarray whose product equals its LCM times its GCD.

## Example

```text
input:  [1, 2, 1, 2, 1, 1, 1]
output: 5
```

## Approach

**Extend from every start**, stopping once the product exceeds any possible LCM times GCD.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
