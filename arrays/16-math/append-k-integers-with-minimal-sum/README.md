# Append K Integers With Minimal Sum

**Difficulty:** Medium · **Source:** [LeetCode 2195](https://leetcode.com/problems/append-k-integers-with-minimal-sum/)

## Problem

Smallest sum of `k` distinct positive integers absent from the array.

## Example

```text
input:  [1, 4, 25, 10, 25], 2
output: 5
```

## Approach

Walk the sorted distinct values and **sum each gap as an arithmetic series**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
