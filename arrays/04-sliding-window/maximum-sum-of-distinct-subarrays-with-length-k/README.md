# Maximum Sum of Distinct Subarrays With Length K

**Difficulty:** Medium · **Source:** [LeetCode 2461](https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/)

## Problem

Largest sum of a length-`k` subarray with all distinct values.

## Example

```text
input:  [1, 5, 4, 2, 9, 9, 9], 3
output: 15
```

## Approach

Slide the window with **value counts**; it qualifies when there are `k` distinct keys.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
