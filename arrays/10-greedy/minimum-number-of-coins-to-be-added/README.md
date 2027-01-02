# Minimum Number of Coins to be Added

**Difficulty:** Medium · **Source:** [LeetCode 2952](https://leetcode.com/problems/minimum-number-of-coins-to-be-added/)

## Problem

Fewest coins to add so every sum up to `target` is obtainable.

## Example

```text
input:  [1, 4, 10], 19
output: 2
```

## Approach

If sums `1..reach` are possible, the next coin must be **at most `reach + 1`**; otherwise add exactly that.

## Complexity

- Time: O(n log n + log target)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
