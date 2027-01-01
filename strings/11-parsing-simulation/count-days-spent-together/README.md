# Days Spent Together

**Difficulty:** Easy · **Source:** [LeetCode 2409](https://leetcode.com/problems/count-days-spent-together/)

## Problem

Two people give arrival and leave dates as `MM-DD` in a non-leap year. Count the shared days.

## Example

```text
input:  "08-15", "08-18", "08-16", "08-19"
output: 3
```

## Approach

Convert to day of year and measure the overlap of the two intervals.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
