# Seconds between Two Clock Times

**Difficulty:** Easy · **Source:** [LeetCode 3986](https://leetcode.com/problems/number-of-elapsed-seconds-between-two-times/)

## Problem

Count the seconds from one `HH:MM:SS` time to a later one on the same day.

## Example

```text
input:  "01:00:00", "01:00:25"
output: 25
```

## Approach

Turn both into seconds since midnight and subtract.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
