# Find Two Non-overlapping Sub-arrays Each With Target Sum

**Difficulty:** Medium · **Source:** [LeetCode 1477](https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/)

## Problem

Shortest total length of two separate subarrays each summing to `target`.

## Example

```text
input:  [3, 2, 2, 4, 3], 3
output: 2
```

## Approach

All values are positive, so slide a window; remember the **shortest match ending before each position**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
