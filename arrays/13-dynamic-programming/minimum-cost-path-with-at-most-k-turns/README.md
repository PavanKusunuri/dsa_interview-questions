# Minimum Cost Path With At Most K Turns

**Difficulty:** Hard · **Source:** [LeetCode 4046](https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/)

## Problem

Cheapest grid walk with at most `k` turns.

## Example

```text
input:  [[2, 7, 3], [1, 4, 5]], 1
output: 12
```

## Approach

One layer per turn count; each direction is filled by a **sweep along that direction**.

## Complexity

- Time: O(kmn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
