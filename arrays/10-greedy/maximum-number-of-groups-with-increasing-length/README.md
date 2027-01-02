# Maximum Number of Groups With Increasing Length

**Difficulty:** Hard · **Source:** [LeetCode 2790](https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/)

## Problem

Most groups of strictly increasing size under per-number usage limits.

## Example

```text
input:  [1, 2, 5]
output: 3
```

## Approach

Sort limits; form another group whenever the **running total reaches `k(k+1)/2`**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
