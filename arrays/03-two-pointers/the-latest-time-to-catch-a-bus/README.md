# The Latest Time to Catch a Bus

**Difficulty:** Medium · **Source:** [LeetCode 2332](https://leetcode.com/problems/the-latest-time-to-catch-a-bus/)

## Problem

Latest time you can arrive and still board a bus.

## Example

```text
input:  [10, 20], [2, 17, 18, 19], 2
output: 16
```

## Approach

Simulate boarding. If the last bus has room, try its departure, else the last boarder's time; then **step back past occupied times**.

## Complexity

- Time: O(n log n + m log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
