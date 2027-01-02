# House Robber

**Difficulty:** Medium · **Source:** [LeetCode 198](https://leetcode.com/problems/house-robber/)

## Problem

Maximise the total taken without taking two neighbours.

## Example

```text
input:  [1, 2, 3, 1]
output: 4
```

## Approach

At each house: either skip it, or take it plus the best from **two houses back**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
