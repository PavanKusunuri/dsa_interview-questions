# Find N Unique Integers Sum up to Zero

**Difficulty:** Easy · **Source:** [LeetCode 1304](https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/)

## Problem

Return `n` distinct integers that sum to zero.

## Example

```text
input:  5
output: [1, 2, -1, -2, 0]   (other answers may also be valid)
```

## Approach

Take **pairs `k` and `-k`**, plus zero when `n` is odd.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
