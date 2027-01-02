# Minimum XOR Sum of Two Arrays

**Difficulty:** Hard · **Source:** [LeetCode 1879](https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/)

## Problem

Reorder the second array to minimise the total pairwise XOR.

## Example

```text
input:  [1, 2], [2, 3]
output: 2
```

## Approach

Bitmask DP: the number of used elements says **which element of the first array** is being matched.

## Complexity

- Time: O(n 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
