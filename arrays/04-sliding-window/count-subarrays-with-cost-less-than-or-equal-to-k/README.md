# Count Subarrays With Cost Less Than or Equal to K

**Difficulty:** Medium · **Source:** [LeetCode 3835](https://leetcode.com/problems/count-subarrays-with-cost-less-than-or-equal-to-k/)

## Problem

Count subarrays whose range times length is at most `k`.

## Example

```text
input:  [1, 3, 2], 4
output: 5
```

## Approach

The cost only grows with length: **sliding window with two deques**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
