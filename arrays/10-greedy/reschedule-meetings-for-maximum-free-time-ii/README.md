# Reschedule Meetings for Maximum Free Time II

**Difficulty:** Medium · **Source:** [LeetCode 3440](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-ii/)

## Problem

Longest free time after moving one meeting anywhere.

## Example

```text
input:  5, [1, 3], [2, 5]
output: 2
```

## Approach

Merging the two gaps around a meeting also adds its length if **some other gap can hold it** (three largest gaps).

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
