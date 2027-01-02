# Minimum Operations to Reduce X to Zero

**Difficulty:** Medium · **Source:** [LeetCode 1658](https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/)

## Problem

Fewest removals from the two ends that add up to exactly `x`.

## Example

```text
input:  [1, 1, 4, 2, 3], 5
output: 2
```

## Approach

Equivalently keep the **longest middle subarray** with sum `total - x`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
