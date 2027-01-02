# Count Subarrays With Median K

**Difficulty:** Hard · **Source:** [LeetCode 2488](https://leetcode.com/problems/count-subarrays-with-median-k/)

## Problem

Count subarrays whose median is `k`.

## Example

```text
input:  [3, 2, 1, 4, 5], 4
output: 3
```

## Approach

Score larger values `+1` and smaller `-1`; a valid subarray contains `k` with **balance 0 or 1**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
