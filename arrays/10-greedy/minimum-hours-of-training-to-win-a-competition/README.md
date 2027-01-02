# Minimum Hours of Training to Win a Competition

**Difficulty:** Easy · **Source:** [LeetCode 2383](https://leetcode.com/problems/minimum-hours-of-training-to-win-a-competition/)

## Problem

Fewest training hours needed to beat all opponents in order.

## Example

```text
input:  5, 3, [1, 4, 3, 2], [2, 6, 3, 1]
output: 8
```

## Approach

Energy must exceed the **total** needed; track experience and **top it up** just before it falls short.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
