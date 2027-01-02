# Maximum Fruits Harvested After at Most K Steps

**Difficulty:** Hard · **Source:** [LeetCode 2106](https://leetcode.com/problems/maximum-fruits-harvested-after-at-most-k-steps/)

## Problem

Most fruit harvested with at most `k` steps along a line.

## Example

```text
input:  [[2, 8], [6, 3], [8, 6]], 5, 4
output: 9
```

## Approach

**Sliding window** of positions: the walk costs the window's width plus the shorter detour to one end.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
