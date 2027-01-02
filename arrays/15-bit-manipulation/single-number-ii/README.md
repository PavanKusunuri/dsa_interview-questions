# Single Number II

**Difficulty:** Medium · **Source:** [LeetCode 137](https://leetcode.com/problems/single-number-ii/)

## Problem

Every number appears three times except one. Find it in constant space.

## Example

```text
input:  [2, 2, 3, 2]
output: 3
```

## Approach

Count each bit **modulo 3** with two masks, `ones` and `twos`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
