# Minimum Number of Refueling Stops

**Difficulty:** Hard · **Source:** [LeetCode 871](https://leetcode.com/problems/minimum-number-of-refueling-stops/)

## Problem

Fewest refuelling stops to reach `target`, or -1.

## Example

```text
input:  1, 1, []
output: 0
```

## Approach

Drive as far as possible; when stuck, refuel from the **largest station already passed**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
