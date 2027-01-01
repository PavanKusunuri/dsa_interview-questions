# Minimum Suffix Flips

**Difficulty:** Medium · **Source:** [LeetCode 1529](https://leetcode.com/problems/minimum-suffix-flips/)

## Problem

Starting from all zeros, each operation flips every bit from index `i` onwards. Reach `target`.

## Example

```text
input:  "10111"
output: 3
```

## Approach

A new flip is needed exactly when the wanted bit differs from the previous one (starting at `0`).

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
