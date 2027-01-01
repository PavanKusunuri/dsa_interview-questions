# Distinct End Points after Skipping K Moves

**Difficulty:** Medium · **Source:** [LeetCode 3694](https://leetcode.com/problems/distinct-points-reachable-after-substring-removal/)

## Problem

Remove exactly one block of `k` moves. How many different final positions are possible?

## Example

```text
input:  "LUL", 1
output: 2
```

## Approach

Removing a block subtracts its displacement, so count **distinct displacements** of windows of size `k` with a sliding window.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
