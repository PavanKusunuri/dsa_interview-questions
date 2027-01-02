# Maximum Sum With at Most K Elements

**Difficulty:** Medium · **Source:** [LeetCode 3462](https://leetcode.com/problems/maximum-sum-with-at-most-k-elements/)

## Problem

Largest sum of at most `k` grid values with a limit per row.

## Example

```text
input:  [[1, 2], [3, 4]], [1, 2], 2
output: 7
```

## Approach

Take each row's best `limits[i]` values, then the **largest `k` overall**.

## Complexity

- Time: O(nm log(nm))
- Space: O(nm)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
