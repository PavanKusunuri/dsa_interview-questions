# Special Permutations

**Difficulty:** Medium · **Source:** [LeetCode 2741](https://leetcode.com/problems/special-permutations/)

## Problem

Count orderings where every neighbouring pair is divisible one way or the other.

## Example

```text
input:  [2, 3, 6]
output: 2
```

## Approach

**Bitmask DP** over (used set, last element).

## Complexity

- Time: O(2^n * n^2)
- Space: O(2^n * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
