# Increasing Triplet Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 334](https://leetcode.com/problems/increasing-triplet-subsequence/)

## Problem

Is there an increasing subsequence of length three?

## Example

```text
input:  [1, 2, 3, 4, 5]
output: true
```

## Approach

Track the **smallest value** and the smallest value that has something smaller before it; anything above the second completes a triple.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
