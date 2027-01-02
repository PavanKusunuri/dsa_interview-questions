# Max Chunks To Make Sorted

**Difficulty:** Medium · **Source:** [LeetCode 769](https://leetcode.com/problems/max-chunks-to-make-sorted/)

## Problem

Most chunks of a permutation of `0..n-1` that can be sorted separately.

## Example

```text
input:  [4, 3, 2, 1, 0]
output: 1
```

## Approach

A chunk can end at `i` exactly when the **running maximum equals `i`**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
