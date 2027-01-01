# Reformat Date

**Difficulty:** Easy · **Source:** [LeetCode 1507](https://leetcode.com/problems/reformat-date/)

## Problem

Turn `20th Oct 2052` into `2052-10-20`.

## Example

```text
input:  "20th Oct 2052"
output: "2052-10-20"
```

## Approach

Split into three parts, drop the day suffix, look up the month.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
