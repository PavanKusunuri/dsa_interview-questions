# Count Homogeneous Substrings

**Difficulty:** Medium · **Source:** [LeetCode 1759](https://leetcode.com/problems/count-number-of-homogenous-substrings/)

## Problem

Count substrings whose characters are all the same, modulo 1e9+7.

## Example

```text
input:  "abbcccaa"
output: 13
```

## Approach

Each character adds the length of the run that ends at it.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
