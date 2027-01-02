# Car Fleet

**Difficulty:** Medium · **Source:** [LeetCode 853](https://leetcode.com/problems/car-fleet/)

## Problem

Cars drive to `target` and cannot pass each other. How many fleets arrive?

## Example

```text
input:  12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]
output: 3
```

## Approach

Process cars from the **nearest to the target**. One starts a new fleet only if its arrival time is later than the fleet ahead.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
