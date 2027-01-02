# Remove Covered Intervals

**Difficulty:** Medium · **Source:** [LeetCode 1288](https://leetcode.com/problems/remove-covered-intervals/)

## Problem

Count intervals not covered by another interval.

## Example

```text
input:  [[1, 4], [3, 6], [2, 8]]
output: 2
```

## Approach

Sort by start, **longest first on ties**; an interval is covered if its end does not pass the largest end so far.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
