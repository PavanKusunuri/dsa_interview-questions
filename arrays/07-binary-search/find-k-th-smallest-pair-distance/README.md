# Find K-th Smallest Pair Distance

**Difficulty:** Hard · **Source:** [LeetCode 719](https://leetcode.com/problems/find-k-th-smallest-pair-distance/)

## Problem

`k`-th smallest absolute difference among all pairs.

## Example

```text
input:  [1, 3, 1], 1
output: 0
```

## Approach

**Binary search on the distance**, counting pairs within it with a sliding window over the sorted array.

## Complexity

- Time: O(n log n + n log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
