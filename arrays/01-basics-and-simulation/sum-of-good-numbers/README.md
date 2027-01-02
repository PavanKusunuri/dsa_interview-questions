# Sum of Good Numbers

**Difficulty:** Easy · **Source:** [LeetCode 3452](https://leetcode.com/problems/sum-of-good-numbers/)

## Problem

Sum of elements larger than both neighbours at distance `k`.

## Example

```text
input:  [1, 3, 2, 1, 5, 4], 2
output: 12
```

## Approach

**Check each index**, treating a missing neighbour as smaller.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
