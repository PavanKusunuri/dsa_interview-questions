# Sorted GCD Pair Queries

**Difficulty:** Hard · **Source:** [LeetCode 3312](https://leetcode.com/problems/sorted-gcd-pair-queries/)

## Problem

The GCD found at given positions of the sorted list of all pair GCDs.

## Example

```text
input:  [2, 3, 4], [0, 2, 2]
output: [1, 2, 2]
```

## Approach

Count pairs with each **exact GCD** from largest to smallest, then binary search the prefix counts.

## Complexity

- Time: O(V log V + q log V)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
