# Number of Squareful Arrays

**Difficulty:** Hard · **Source:** [LeetCode 996](https://leetcode.com/problems/number-of-squareful-arrays/)

## Problem

Count distinct orderings in which every adjacent pair sums to a perfect square.

## Example

```text
input:  [1, 17, 8]
output: 2
```

## Approach

Backtrack over **distinct values with counts**, moving only to values that form a square with the previous one.

## Complexity

- Time: O(n!) worst case
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
