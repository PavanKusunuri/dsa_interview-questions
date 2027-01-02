# Minimum Number of Taps to Open to Water a Garden

**Difficulty:** Hard · **Source:** [LeetCode 1326](https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/)

## Problem

Fewest taps that water the whole garden.

## Example

```text
input:  5, [3, 4, 1, 1, 0, 0]
output: 1
```

## Approach

Turn each tap into an interval and run **Jump Game II** over the farthest reach from each left end.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
