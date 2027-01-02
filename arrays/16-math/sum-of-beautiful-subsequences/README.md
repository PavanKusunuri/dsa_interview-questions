# Sum of Beautiful Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 3671](https://leetcode.com/problems/sum-of-beautiful-subsequences/)

## Problem

Sum of GCD values over all strictly increasing subsequences.

## Example

```text
input:  [1, 2, 3]
output: 10
```

## Approach

For each divisor count increasing subsequences of its multiples with a **Fenwick tree**, then subtract larger divisors.

## Complexity

- Time: O(n sqrt(V) + D log n)
- Space: O(V + D)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
