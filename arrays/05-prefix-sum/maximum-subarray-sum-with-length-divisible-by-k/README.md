# Maximum Subarray Sum With Length Divisible by K

**Difficulty:** Medium · **Source:** [LeetCode 3381](https://leetcode.com/problems/maximum-subarray-sum-with-length-divisible-by-k/)

## Problem

Largest subarray sum whose length is a multiple of `k`.

## Example

```text
input:  [1, 2], 1
output: 3
```

## Approach

Subtract the **smallest earlier prefix sum with the same index mod `k`**.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
