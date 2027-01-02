# K Divisible Elements Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 2261](https://leetcode.com/problems/k-divisible-elements-subarrays/)

## Problem

Distinct subarrays with at most `k` elements divisible by `p`.

## Example

```text
input:  [2, 3, 3, 2, 2], 2, 2
output: 11
```

## Approach

Extend from every start until the limit is exceeded, storing each subarray in a **set**.

## Complexity

- Time: O(n^3)
- Space: O(n^3)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
