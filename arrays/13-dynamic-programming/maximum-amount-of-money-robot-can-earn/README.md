# Maximum Amount of Money Robot Can Earn

**Difficulty:** Medium · **Source:** [LeetCode 3418](https://leetcode.com/problems/maximum-amount-of-money-robot-can-earn/)

## Problem

Most profit moving right and down while cancelling at most two robbers.

## Example

```text
input:  [[0, 1, -1], [1, -2, 3], [2, -3, 4]]
output: 8
```

## Approach

Grid DP with **one state per number of cancellations used**.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
