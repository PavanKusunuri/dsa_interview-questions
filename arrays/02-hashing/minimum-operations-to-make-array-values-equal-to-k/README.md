# Minimum Operations to Make Array Values Equal to K

**Difficulty:** Easy · **Source:** [LeetCode 3375](https://leetcode.com/problems/minimum-operations-to-make-array-values-equal-to-k/)

## Problem

Fewest capping operations to make every element equal to `k`.

## Example

```text
input:  [5, 2, 5, 4, 5], 2
output: 2
```

## Approach

Each operation removes **one distinct value above `k`**; anything below `k` makes it impossible.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
