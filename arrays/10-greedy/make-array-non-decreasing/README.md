# Make Array Non-decreasing

**Difficulty:** Medium · **Source:** [LeetCode 3523](https://leetcode.com/problems/make-array-non-decreasing/)

## Problem

Longest non-decreasing array reachable by replacing subarrays with their maximum.

## Example

```text
input:  [4, 2, 5, 3, 5]
output: 3
```

## Approach

Keep an element whenever it is **at least the last kept one**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
