# Shortest Subarray With OR at Least K II

**Difficulty:** Medium · **Source:** [LeetCode 3097](https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/)

## Problem

Shortest subarray whose OR reaches `k` (large input).

## Example

```text
input:  [1, 2, 3], 2
output: 1
```

## Approach

**Sliding window** with a count per bit, so elements can be removed from the OR.

## Complexity

- Time: O(30n)
- Space: O(30)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
