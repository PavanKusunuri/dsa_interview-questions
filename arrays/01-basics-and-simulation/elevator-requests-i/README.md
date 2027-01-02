# Elevator Requests I

**Difficulty:** Easy · **Source:** [LeetCode 4020](https://leetcode.com/problems/elevator-requests-i/)

## Problem

Seconds an elevator needs to serve floors in order.

## Example

```text
input:  5, [2, 1, 4, 3]
output: 7
```

## Approach

**Add the distances** between consecutive stops, starting at floor 0.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
