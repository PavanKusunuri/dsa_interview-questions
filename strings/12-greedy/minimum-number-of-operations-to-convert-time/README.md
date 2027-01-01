# Operations to Convert a Time

**Difficulty:** Easy · **Source:** [LeetCode 2224](https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/)

## Problem

Add 1, 5, 15 or 60 minutes per operation to get from one time to the other.

## Example

```text
input:  "02:30", "04:35"
output: 3
```

## Approach

Each step size divides the next, so take the largest first.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
