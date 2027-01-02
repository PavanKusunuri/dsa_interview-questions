# Corporate Flight Bookings

**Difficulty:** Medium · **Source:** [LeetCode 1109](https://leetcode.com/problems/corporate-flight-bookings/)

## Problem

Each booking adds seats to a range of flights. Return the total per flight.

## Example

```text
input:  [[1, 2, 10], [2, 3, 20], [2, 5, 25]], 5
output: [10, 55, 45, 25, 25]
```

## Approach

A **difference array**: add at the start, subtract after the end, then take prefix sums.

## Complexity

- Time: O(n + bookings)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
