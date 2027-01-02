# My Calendar I

**Difficulty:** Medium · **Source:** [LeetCode 729](https://leetcode.com/problems/my-calendar-i/)

## Problem

A calendar that accepts a booking only if it overlaps no earlier one.

## Example

```text
operations: ["MyCalendar", "book", "book", "book"]
arguments:  [[], [10, 20], [15, 25], [20, 30]]
results:    [null, true, false, true]
```

## Approach

Keep bookings **sorted** and check just the neighbours of the insertion point.

## Complexity

- Time: O(n) per booking
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
