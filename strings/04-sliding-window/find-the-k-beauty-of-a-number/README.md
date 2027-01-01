# K-Beauty of a Number

**Difficulty:** Easy · **Source:** [LeetCode 2269](https://leetcode.com/problems/find-the-k-beauty-of-a-number/)

## Problem

Count length-`k` substrings of `num` that divide it.

## Example

```text
input:  240, 2
output: 2
```

## Approach

Check every window, skipping zero.

## Complexity

- Time: O(n * k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
