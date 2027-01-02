# Find the Smallest Divisor Given a Threshold

**Difficulty:** Medium · **Source:** [LeetCode 1283](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/)

## Problem

Smallest divisor whose sum of rounded-up quotients is within the threshold.

## Example

```text
input:  [1, 2, 5, 9], 6
output: 5
```

## Approach

The sum falls as the divisor grows: **binary search** on the divisor.

## Complexity

- Time: O(n log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
