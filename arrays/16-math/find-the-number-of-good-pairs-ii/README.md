# Find the Number of Good Pairs II

**Difficulty:** Medium · **Source:** [LeetCode 3164](https://leetcode.com/problems/find-the-number-of-good-pairs-ii/)

## Problem

Pairs where `nums1[i]` is divisible by `nums2[j] * k` (large input).

## Example

```text
input:  [1, 3, 4], [1, 3, 4], 1
output: 5
```

## Approach

Divide by `k`, then for each distinct divisor **walk its multiples**.

## Complexity

- Time: O(n + m + V log V)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
