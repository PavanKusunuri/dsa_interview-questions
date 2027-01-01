# Ones and Zeroes

**Difficulty:** Medium · **Source:** [LeetCode 474](https://leetcode.com/problems/ones-and-zeroes/)

## Problem

Pick the most binary strings using at most `m` zeros and `n` ones in total.

## Example

```text
input:  ["10", "0001", "111001", "1", "0"], 5, 3
output: 4
```

## Approach

A **0/1 knapsack with two capacities**. `dp[z][o]` = most strings within that budget. Iterate capacities downward so each string is used once.

## Complexity

- Time: O(len * m * n)
- Space: O(m * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
