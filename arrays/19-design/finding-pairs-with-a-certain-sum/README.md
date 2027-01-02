# Finding Pairs With a Certain Sum

**Difficulty:** Medium · **Source:** [LeetCode 1865](https://leetcode.com/problems/finding-pairs-with-a-certain-sum/)

## Problem

Count pairs from two arrays with a given sum, while the second array changes.

## Example

```text
operations: ["FindSumPairs", "count", "add", "count", "count", "add", "add", "count"]
arguments:  [[[1, 1, 2, 2, 2, 3], [1, 4, 5, 2, 5, 4]], [7], [3, 2], [8], [4], [0, 1], [1, 1], [7]]
results:    [null, 8, null, 2, 1, null, null, 11]
```

## Approach

The first array is small: keep a **count of the second array's values** and loop over the first.

## Complexity

- Time: O(n1) per count, O(1) per add
- Space: O(n2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
