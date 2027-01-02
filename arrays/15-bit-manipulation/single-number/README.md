# Single Number

**Difficulty:** Easy · **Source:** [LeetCode 136](https://leetcode.com/problems/single-number/)

## Problem

Every number appears twice except one. Find it in constant space.

## Example

```text
input:  [2, 2, 1]
output: 1
```

## Approach

**XOR** everything: equal pairs cancel to zero.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
