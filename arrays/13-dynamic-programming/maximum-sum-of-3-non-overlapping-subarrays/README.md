# Maximum Sum of 3 Non-Overlapping Subarrays

**Difficulty:** Hard · **Source:** [LeetCode 689](https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/)

## Problem

Starting indices of three non-overlapping length-`k` subarrays with the largest total.

## Example

```text
input:  [1, 2, 1, 2, 6, 7, 5, 1], 2
output: [0, 3, 5]
```

## Approach

For each middle window, combine the **best window to its left** and the best to its right, preferring earlier indices on ties.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
