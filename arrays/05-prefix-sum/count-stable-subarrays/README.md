# Count Stable Subarrays

**Difficulty:** Hard · **Source:** [LeetCode 3748](https://leetcode.com/problems/count-stable-subarrays/)

## Problem

Count non-decreasing subarrays inside each query range.

## Example

```text
input:  [3, 1, 2], [[0, 1], [1, 2], [0, 2]]
output: [2, 3, 4]
```

## Approach

Only the **first run is cut** by the query; a prefix sum of per-end counts covers the rest.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
