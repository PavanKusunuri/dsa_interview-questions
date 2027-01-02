# Profitable Schemes

**Difficulty:** Hard · **Source:** [LeetCode 879](https://leetcode.com/problems/profitable-schemes/)

## Problem

Count subsets of jobs using at most `n` people and earning at least `minProfit`.

## Example

```text
input:  5, 3, [2, 2], [2, 3]
output: 2
```

## Approach

A 0/1 **knapsack over (people, profit)**, capping profit at the target.

## Complexity

- Time: O(jobs * n * P)
- Space: O(n * P)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
