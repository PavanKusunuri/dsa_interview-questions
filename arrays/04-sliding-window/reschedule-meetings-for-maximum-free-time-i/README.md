# Reschedule Meetings for Maximum Free Time I

**Difficulty:** Medium · **Source:** [LeetCode 3439](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/)

## Problem

Longest free time after shifting up to `k` meetings without reordering.

## Example

```text
input:  5, 1, [1, 3], [2, 5]
output: 2
```

## Approach

Moving `k` meetings merges **`k + 1` consecutive gaps**; take the largest window.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
