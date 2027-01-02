# Maximum Strength of a Group

**Difficulty:** Medium · **Source:** [LeetCode 2708](https://leetcode.com/problems/maximum-strength-of-a-group/)

## Problem

Largest product of a non-empty group.

## Example

```text
input:  [3, -1, -5, 2, 5, -9]
output: 1350
```

## Approach

Keep both the **largest and smallest product** so far, since a negative flips them.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
