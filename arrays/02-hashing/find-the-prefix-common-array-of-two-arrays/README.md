# Find the Prefix Common Array of Two Arrays

**Difficulty:** Medium · **Source:** [LeetCode 2657](https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/)

## Problem

How many values the two prefixes share at each length.

## Example

```text
input:  [1, 3, 2, 4], [3, 1, 2, 4]
output: [0, 2, 3, 4]
```

## Approach

A value becomes common the **second time** it is seen.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
