# Sequence Reconstruction

**Difficulty:** Medium · **Source:** [LeetCode 444](https://leetcode.com/problems/sequence-reconstruction/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Is `nums` (a permutation of `1..n`) the only shortest supersequence of the given sequences?

## Example

```text
input:  [1, 2, 3], [[1, 2], [1, 3]]
output: false
```

## Approach

It is unique iff **every adjacent pair of `nums` appears adjacently** in some sequence, and all sequences are subsequences of `nums`.

## Complexity

- Time: O(n + total length)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
