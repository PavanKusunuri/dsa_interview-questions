# Minimum Sum of Squared Difference

**Difficulty:** Medium · **Source:** [LeetCode 2333](https://leetcode.com/problems/minimum-sum-of-squared-difference/)

## Problem

Smallest sum of squared differences after a limited number of unit changes.

## Example

```text
input:  [1, 2, 3, 4], [2, 10, 20, 19], 0, 0
output: 579
```

## Approach

Both budgets act on the differences alike. **Level the largest differences first**, using counts per value.

## Complexity

- Time: O(n + max)
- Space: O(max)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
