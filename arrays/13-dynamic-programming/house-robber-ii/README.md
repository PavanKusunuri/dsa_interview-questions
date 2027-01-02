# House Robber II

**Difficulty:** Medium · **Source:** [LeetCode 213](https://leetcode.com/problems/house-robber-ii/)

## Problem

The same, but the houses form a circle.

## Example

```text
input:  [2, 3, 2]
output: 3
```

## Approach

The first and last cannot both be taken, so solve the line **without the first** and **without the last**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
