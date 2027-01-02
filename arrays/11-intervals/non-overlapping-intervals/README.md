# Non-overlapping Intervals

**Difficulty:** Medium · **Source:** [LeetCode 435](https://leetcode.com/problems/non-overlapping-intervals/)

## Problem

Fewest intervals to remove so that none overlap (touching is allowed).

## Example

```text
input:  [[1, 2], [2, 3], [3, 4], [1, 3]]
output: 1
```

## Approach

Keep as many as possible: **sort by end** and take each interval that starts after the last one kept.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
