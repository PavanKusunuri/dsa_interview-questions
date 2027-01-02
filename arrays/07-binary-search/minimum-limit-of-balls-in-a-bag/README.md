# Minimum Limit of Balls in a Bag

**Difficulty:** Medium · **Source:** [LeetCode 1760](https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/)

## Problem

Smallest possible largest bag after a limited number of splits.

## Example

```text
input:  [9], 2
output: 3
```

## Approach

**Binary search the size**: a bag of `x` needs `(x - 1) // size` splits.

## Complexity

- Time: O(n log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
