# Base 7

**Difficulty:** Easy · **Source:** [LeetCode 504](https://leetcode.com/problems/base-7/)

## Problem

Write an integer in base 7.

## Example

```text
input:  100
output: "202"
```

## Approach

Repeatedly take the remainder by 7, then add the sign back.

## Complexity

- Time: O(log n)
- Space: O(log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
