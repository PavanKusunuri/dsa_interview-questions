# Count the Number of Incremovable Subarrays II

**Difficulty:** Hard · **Source:** [LeetCode 2972](https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-ii/)

## Problem

Count removable subarrays for large inputs.

## Example

```text
input:  [1, 2, 3, 4]
output: 10
```

## Approach

Keep an increasing prefix and suffix: for each **suffix start**, binary search how much prefix fits below it.

## Complexity

- Time: O(n log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
