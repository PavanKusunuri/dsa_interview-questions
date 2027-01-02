# Watering Plants

**Difficulty:** Medium · **Source:** [LeetCode 2079](https://leetcode.com/problems/watering-plants/)

## Problem

Steps to water plants in a row, refilling at the river.

## Example

```text
input:  [2, 2, 3, 3], 5
output: 14
```

## Approach

**Simulate**; a refill before plant `i` costs an extra `2i` steps.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
