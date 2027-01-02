# Minimum Sum After Divisible Sum Deletions

**Difficulty:** Medium · **Source:** [LeetCode 3654](https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/)

## Problem

Smallest sum left after deleting subarrays whose sums are divisible by `k`.

## Example

```text
input:  [1, 1, 1], 2
output: 1
```

## Approach

DP over prefixes: jump back to the **cheapest prefix with the same remainder**.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
