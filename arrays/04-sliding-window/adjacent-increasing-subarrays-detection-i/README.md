# Adjacent Increasing Subarrays Detection I

**Difficulty:** Easy · **Source:** [LeetCode 3349](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-i/)

## Problem

Are there two adjacent strictly increasing subarrays of length `k`?

## Example

```text
input:  [2, 5, 7, 8, 9, 2, 3, 4, 3, 1], 3
output: true
```

## Approach

Track the **current and previous increasing run lengths**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
