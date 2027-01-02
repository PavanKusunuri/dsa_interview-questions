# Fruit Into Baskets

**Difficulty:** Medium · **Source:** [LeetCode 904](https://leetcode.com/problems/fruit-into-baskets/)

## Problem

Longest subarray containing at most two distinct values.

## Example

```text
input:  [1, 2, 1]
output: 3
```

## Approach

Sliding window with a count per value; **shrink while there are three**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
