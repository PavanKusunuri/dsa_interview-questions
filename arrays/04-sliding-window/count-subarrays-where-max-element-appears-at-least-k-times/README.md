# Count Subarrays Where Max Element Appears at Least K Times

**Difficulty:** Medium · **Source:** [LeetCode 2962](https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/)

## Problem

Count subarrays where the global maximum appears at least `k` times.

## Example

```text
input:  [1, 3, 2, 3, 3], 2
output: 6
```

## Approach

**Sliding window**: all starts left of the shrunken window qualify.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
