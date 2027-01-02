# Minimum Time to Make Array Sum At Most x

**Difficulty:** Hard · **Source:** [LeetCode 2809](https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/)

## Problem

Least time to get the sum to at most `x` when one element can be zeroed each second.

## Example

```text
input:  [1, 2, 3], [1, 2, 3], 4
output: 3
```

## Approach

Zero faster-growing elements **later**: sort by growth and run a knapsack on the number of resets.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
