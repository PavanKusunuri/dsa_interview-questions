# Minimum Total Distance Traveled

**Difficulty:** Hard · **Source:** [LeetCode 2463](https://leetcode.com/problems/minimum-total-distance-traveled/)

## Problem

Least total distance to send every robot to a factory with limited capacity.

## Example

```text
input:  [0, 4, 6], [[2, 2], [6, 2]]
output: 4
```

## Approach

Sorted, each factory takes a **contiguous block of robots**; DP over factories.

## Complexity

- Time: O(f n * limit)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
