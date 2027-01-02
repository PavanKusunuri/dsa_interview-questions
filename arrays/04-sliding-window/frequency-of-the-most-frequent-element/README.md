# Frequency of the Most Frequent Element

**Difficulty:** Medium · **Source:** [LeetCode 1838](https://leetcode.com/problems/frequency-of-the-most-frequent-element/)

## Problem

Highest frequency reachable with `k` increments.

## Example

```text
input:  [1, 2, 4], 5
output: 3
```

## Approach

Sort; a window is feasible when **`max * size - sum <= k`**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
