# Maximize Sum of Device Ratings

**Difficulty:** Medium · **Source:** [LeetCode 3961](https://leetcode.com/problems/maximize-sum-of-device-ratings/)

## Problem

Best total of device minimums when each may give away one unit.

## Example

```text
input:  [[1, 3], [2, 2]]
output: 4
```

## Approach

Send every smallest unit to **one sink device**, the one with the smallest second minimum.

## Complexity

- Time: O(mn log n)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
