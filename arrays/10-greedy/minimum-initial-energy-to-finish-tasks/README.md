# Minimum Initial Energy to Finish Tasks

**Difficulty:** Hard · **Source:** [LeetCode 1665](https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/)

## Problem

Least starting energy that lets you finish every task in some order.

## Example

```text
input:  [[1, 2], [2, 4], [4, 8]]
output: 8
```

## Approach

Do tasks with the **largest gap between minimum and cost first**; compute the requirement in reverse.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
