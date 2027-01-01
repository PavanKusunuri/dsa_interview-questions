# Furthest Point after K Direction Changes

**Difficulty:** Medium · **Source:** [LeetCode 3443](https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/)

## Problem

Walk `NSEW` moves, changing at most `k` of them. Find the largest distance from the origin reached at any time.

## Example

```text
input:  "NWSE", 1
output: 3
```

## Approach

After `i` moves each change can add at most 2, and the distance can never exceed `i`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
