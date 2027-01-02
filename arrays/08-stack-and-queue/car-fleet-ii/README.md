# Car Fleet II

**Difficulty:** Hard · **Source:** [LeetCode 1776](https://leetcode.com/problems/car-fleet-ii/)

## Problem

When does each car catch the next one on a one-way road?

## Example

```text
input:  [[1, 2], [2, 1], [4, 3], [7, 2]]
output: [1.0, -1.0, 3.0, -1.0]
```

## Approach

Process from the front backwards with a **stack of fleets**, dropping any that a car cannot reach before it merges away.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
