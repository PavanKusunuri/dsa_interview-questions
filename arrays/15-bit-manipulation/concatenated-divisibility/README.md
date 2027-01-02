# Concatenated Divisibility

**Difficulty:** Hard · **Source:** [LeetCode 3533](https://leetcode.com/problems/concatenated-divisibility/)

## Problem

Smallest-order permutation whose concatenation is divisible by `k`.

## Example

```text
input:  [3, 12, 45], 5
output: [3, 12, 45]
```

## Approach

DFS in sorted order, **memoising dead (used set, remainder)** states.

## Complexity

- Time: O(2^n n k)
- Space: O(2^n k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
