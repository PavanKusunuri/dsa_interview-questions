# Combination Sum IV

**Difficulty:** Medium · **Source:** [LeetCode 377](https://leetcode.com/problems/combination-sum-iv/)

## Problem

Count ordered sequences of the numbers (with reuse) that add up to `target`.

## Example

```text
input:  [1, 2, 3], 4
output: 7
```

## Approach

Order matters, so loop over **totals on the outside** and try every last number.

## Complexity

- Time: O(target * n)
- Space: O(target)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
