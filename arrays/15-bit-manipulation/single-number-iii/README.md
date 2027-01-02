# Single Number III

**Difficulty:** Medium · **Source:** [LeetCode 260](https://leetcode.com/problems/single-number-iii/)

## Problem

Every number appears twice except two. Find both in constant space.

## Example

```text
input:  [1, 2, 1, 3, 2, 5]
output: [3, 5]
```

## Approach

XOR gives `a ^ b`. Its lowest set bit **separates `a` from `b`**, so XOR each group on its own.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
