# Closest Dessert Cost

**Difficulty:** Medium · **Source:** [LeetCode 1774](https://leetcode.com/problems/closest-dessert-cost/)

## Problem

Dessert cost closest to the target with one base and up to two of each topping.

## Example

```text
input:  [1, 7], [3, 4], 10
output: 10
```

## Approach

Build the **set of all topping totals**, then add each base.

## Complexity

- Time: O(3^m)
- Space: O(3^m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
