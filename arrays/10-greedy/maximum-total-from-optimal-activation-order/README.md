# Maximum Total from Optimal Activation Order

**Difficulty:** Medium · **Source:** [LeetCode 3645](https://leetcode.com/problems/maximum-total-from-optimal-activation-order/)

## Problem

Largest total activation when elements switch off as the active count grows.

## Example

```text
input:  [3, 5, 8], [2, 1, 3]
output: 16
```

## Approach

For each limit `L`, the **largest `L` values** with that limit can all be taken.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
