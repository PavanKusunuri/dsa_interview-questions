# Minimum Subarray Length With Distinct Sum At Least K

**Difficulty:** Medium · **Source:** [LeetCode 3795](https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/)

## Problem

Shortest subarray whose distinct values add to at least `k`.

## Example

```text
input:  [2, 2, 3, 1], 4
output: 2
```

## Approach

**Sliding window** with a count per value.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
