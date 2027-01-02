# Next Permutation

**Difficulty:** Medium · **Source:** [LeetCode 31](https://leetcode.com/problems/next-permutation/)

## Problem

Rearrange into the next permutation in dictionary order (wrapping to sorted), in place.

## Example

```text
input:      [1, 2, 3]
after call: [1, 3, 2]
```

## Approach

Find the last position that **rises**, swap it with the smallest larger value to its right, then reverse the tail.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
