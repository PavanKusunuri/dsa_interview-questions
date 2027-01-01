# Days Between Two Dates

**Difficulty:** Easy · **Source:** [LeetCode 1360](https://leetcode.com/problems/number-of-days-between-two-dates/)

## Problem

Return the number of days between two `YYYY-MM-DD` dates.

## Example

```text
input:  "2019-06-29", "2019-06-30"
output: 1
```

## Approach

Use the date library. Without one, convert each date to a day count since a fixed start, remembering leap years.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
