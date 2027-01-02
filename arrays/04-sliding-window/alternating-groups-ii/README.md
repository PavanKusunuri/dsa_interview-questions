# Alternating Groups II

**Difficulty:** Medium · **Source:** [LeetCode 3208](https://leetcode.com/problems/alternating-groups-ii/)

## Problem

Number of alternating windows of size `k` on a circle.

## Example

```text
input:  [0, 1, 0, 1, 0], 3
output: 3
```

## Approach

Walk `n + k - 1` tiles tracking the **current alternating run**.

## Complexity

- Time: O(n + k)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
