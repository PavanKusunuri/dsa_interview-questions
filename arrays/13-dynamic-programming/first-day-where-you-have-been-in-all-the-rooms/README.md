# First Day Where You Have Been in All the Rooms

**Difficulty:** Medium · **Source:** [LeetCode 1997](https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/)

## Problem

First day on which every room has been visited under the visiting rule.

## Example

```text
input:  [0, 0]
output: 2
```

## Approach

Reaching room `i + 1` means finishing `i` twice: **`day[i+1] = 2 day[i] - day[nextVisit[i]] + 2`**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
