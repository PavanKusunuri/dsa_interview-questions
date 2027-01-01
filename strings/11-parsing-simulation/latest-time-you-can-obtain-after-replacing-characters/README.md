# Latest 12-Hour Time

**Difficulty:** Easy · **Source:** [LeetCode 3114](https://leetcode.com/problems/latest-time-you-can-obtain-after-replacing-characters/)

## Problem

Replace the `?`s to get the latest `HH:MM` between `00:00` and `11:59`.

## Example

```text
input:  "1?:?4"
output: "11:54"
```

## Approach

Try all 720 times from the latest downwards.

## Complexity

- Time: O(720)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
