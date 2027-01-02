# Number of Zero-Filled Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 2348](https://leetcode.com/problems/number-of-zero-filled-subarrays/)

## Problem

Count subarrays made only of zeros.

## Example

```text
input:  [1, 3, 0, 0, 2, 0, 0, 4]
output: 6
```

## Approach

Each zero adds **as many subarrays as the current run length**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
