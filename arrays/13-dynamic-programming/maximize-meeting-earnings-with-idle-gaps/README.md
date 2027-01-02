# Maximize Meeting Earnings with Idle Gaps

**Difficulty:** Hard · **Source:** [LeetCode 4068](https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/)

## Problem

Best earnings from non-overlapping meetings plus pay for idle gaps.

## Example

```text
input:  [[2, 5, 4], [6, 8, 3]]
output: 8
```

## Approach

The gaps telescope to **last end minus first start minus durations**; DP by start time.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
