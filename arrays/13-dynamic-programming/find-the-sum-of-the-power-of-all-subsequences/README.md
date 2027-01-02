# Find the Sum of the Power of All Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 3082](https://leetcode.com/problems/find-the-sum-of-the-power-of-all-subsequences/)

## Problem

Sum over all subsequences of the number of their sub-subsequences summing to `k`.

## Example

```text
input:  [1, 2, 3], 3
output: 6
```

## Approach

Knapsack where each element is **out, extra, or part of the sum**: `dp[s] = 2 dp[s] + dp[s - x]`.

## Complexity

- Time: O(nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
