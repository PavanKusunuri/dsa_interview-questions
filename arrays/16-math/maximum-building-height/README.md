# Maximum Building Height

**Difficulty:** Hard · **Source:** [LeetCode 1840](https://leetcode.com/problems/maximum-building-height/)

## Problem

Tallest building possible when neighbours differ by at most 1 and some have caps.

## Example

```text
input:  5, [[2, 1], [4, 1]]
output: 2
```

## Approach

Tighten caps with a **left-to-right and right-to-left pass**, then find the peak between each neighbouring pair.

## Complexity

- Time: O(r log r)
- Space: O(r)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
