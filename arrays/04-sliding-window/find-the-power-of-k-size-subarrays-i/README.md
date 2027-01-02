# Find the Power of K-Size Subarrays I

**Difficulty:** Medium · **Source:** [LeetCode 3254](https://leetcode.com/problems/find-the-power-of-k-size-subarrays-i/)

## Problem

For each window of size `k`, its maximum if it is consecutive ascending (small input).

## Example

```text
input:  [1, 2, 3, 4, 3, 2, 5], 3
output: [3, 4, -1, -1, -1]
```

## Approach

Track the **length of the consecutive run** ending at each index.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
