# Apply Operations to Maximize Score

**Difficulty:** Hard · **Source:** [LeetCode 2818](https://leetcode.com/problems/apply-operations-to-maximize-score/)

## Problem

Best product from `k` subarray picks, each contributing its highest prime-score element.

## Example

```text
input:  [8, 3, 9, 3, 8], 2
output: 81
```

## Approach

Count with **monotonic stacks** how many subarrays pick each element, then use the largest values first.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
