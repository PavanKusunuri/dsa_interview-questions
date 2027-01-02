# Maximum Coins From K Consecutive Bags

**Difficulty:** Medium · **Source:** [LeetCode 3413](https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/)

## Problem

Most coins in `k` consecutive bags, with bags filled by disjoint segments.

## Example

```text
input:  [[8, 10, 1], [1, 3, 2], [5, 6, 4]], 4
output: 10
```

## Approach

An optimal window **starts at a segment start or ends at a segment end**; slide both ways by mirroring.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
