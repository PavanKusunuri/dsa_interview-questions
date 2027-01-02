# Minimum Operations to Convert All Elements to Zero

**Difficulty:** Medium · **Source:** [LeetCode 3542](https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/)

## Problem

Fewest operations zeroing the minimum of a chosen subarray each time.

## Example

```text
input:  [0, 2]
output: 1
```

## Approach

A **monotonic stack**: each new distinct level not blocked by a smaller value costs one operation.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
