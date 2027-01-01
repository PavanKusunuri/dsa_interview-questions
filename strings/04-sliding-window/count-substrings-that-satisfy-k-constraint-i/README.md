# K-Constraint Substrings I

**Difficulty:** Easy · **Source:** [LeetCode 3258](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-i/)

## Problem

A binary substring is valid if it has at most `k` zeros or at most `k` ones. Count them.

## Example

```text
input:  "10101", 1
output: 12
```

## Approach

Sliding window: shrink while **both** counts exceed `k`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
