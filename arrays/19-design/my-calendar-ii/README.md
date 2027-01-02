# My Calendar II

**Difficulty:** Medium · **Source:** [LeetCode 731](https://leetcode.com/problems/my-calendar-ii/)

## Problem

A calendar that allows double bookings but never triple.

## Example

```text
operations: ["MyCalendarTwo", "book", "book", "book", "book", "book", "book"]
arguments:  [[], [10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]
results:    [null, true, true, true, false, true, true]
```

## Approach

Keep the list of bookings and the list of **double-booked regions**; a new event may not touch any of the latter.

## Complexity

- Time: O(n) per booking
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
