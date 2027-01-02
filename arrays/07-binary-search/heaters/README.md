# Heaters

**Difficulty:** Medium · **Source:** [LeetCode 475](https://leetcode.com/problems/heaters/)

## Problem

Smallest common radius so the heaters cover every house.

## Example

```text
input:  [1, 2, 3], [2]
output: 1
```

## Approach

Each house needs its **nearest heater**, found by binary search; the answer is the worst of these.

## Complexity

- Time: O((n + m) log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
