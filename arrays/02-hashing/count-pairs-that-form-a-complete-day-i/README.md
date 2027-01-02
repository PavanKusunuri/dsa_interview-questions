# Count Pairs That Form a Complete Day I

**Difficulty:** Easy · **Source:** [LeetCode 3184](https://leetcode.com/problems/count-pairs-that-form-a-complete-day-i/)

## Problem

Pairs of hours adding to a multiple of 24 (small input).

## Example

```text
input:  [12, 12, 30, 24, 24]
output: 2
```

## Approach

Count earlier values by **remainder** and look up the complement.

## Complexity

- Time: O(n)
- Space: O(24)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
