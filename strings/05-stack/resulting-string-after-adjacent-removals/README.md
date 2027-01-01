# Remove Neighbouring Alphabet Letters

**Difficulty:** Medium · **Source:** [LeetCode 3561](https://leetcode.com/problems/resulting-string-after-adjacent-removals/)

## Problem

Repeatedly remove the leftmost pair of neighbours that are consecutive letters (`z` and `a` included).

## Example

```text
input:  "abc"
output: "c"
```

## Approach

A **stack** performs removals in exactly that order.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
