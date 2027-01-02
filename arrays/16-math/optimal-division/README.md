# Optimal Division

**Difficulty:** Medium · **Source:** [LeetCode 553](https://leetcode.com/problems/optimal-division/)

## Problem

Parenthesise `a/b/c/...` to get the largest value.

## Example

```text
input:  [1000, 100, 10, 2]
output: "1000/(100/10/2)"
```

## Approach

The first number is always on top and the second always below, so **put everything after the first into one bracket**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
