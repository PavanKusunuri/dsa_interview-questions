# Key Card Used Three Times in an Hour

**Difficulty:** Medium · **Source:** [LeetCode 1604](https://leetcode.com/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/)

## Problem

Return, sorted, the names that used their card at least three times within 60 minutes in one day.

## Example

```text
input:  ["daniel", "daniel", "daniel", "luis", "luis", "luis", "luis"], ["10:00", "10:40", "11:00", "09:00", "11:00", "13:00", "15:00"]
output: ["daniel"]
```

## Approach

Group times by name, sort, and compare each time with the one two places later.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
