# Shift Letters until All are A

**Difficulty:** Medium · **Source:** [LeetCode 3675](https://leetcode.com/problems/minimum-operations-to-transform-string/)

## Problem

One operation advances every copy of a chosen letter (cyclically). Make the string all `a`.

## Example

```text
input:  "yz"
output: 2
```

## Approach

The smallest letter other than `a` has the furthest to travel, and the others merge into it on the way.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
