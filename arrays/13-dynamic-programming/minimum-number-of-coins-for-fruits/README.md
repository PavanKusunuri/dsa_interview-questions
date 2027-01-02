# Minimum Number of Coins for Fruits

**Difficulty:** Medium · **Source:** [LeetCode 2944](https://leetcode.com/problems/minimum-number-of-coins-for-fruits/)

## Problem

Fewest coins to get every fruit when buying fruit `i` frees the next `i`.

## Example

```text
input:  [3, 1, 2]
output: 4
```

## Approach

DP from the right: after buying `i`, the **next purchase is at most `2i + 1`**.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
