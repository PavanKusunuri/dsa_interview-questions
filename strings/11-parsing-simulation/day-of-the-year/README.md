# Day of the Year

**Difficulty:** Easy · **Source:** [LeetCode 1154](https://leetcode.com/problems/day-of-the-year/)

## Problem

Given `YYYY-MM-DD`, return the day number within the year.

## Example

```text
input:  "2019-01-09"
output: 9
```

## Approach

Add the lengths of the earlier months plus the day. February gets 29 days in leap years: divisible by 4, except centuries not divisible by 400.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
