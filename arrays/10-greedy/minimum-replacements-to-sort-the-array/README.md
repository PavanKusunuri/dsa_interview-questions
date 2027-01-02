# Minimum Replacements to Sort the Array

**Difficulty:** Hard · **Source:** [LeetCode 2366](https://leetcode.com/problems/minimum-replacements-to-sort-the-array/)

## Problem

Fewest splits needed to make the array non-decreasing.

## Example

```text
input:  [3, 9, 3]
output: 2
```

## Approach

Scan from the right: split each value into the **fewest parts not above the limit**; the smallest part becomes the new limit.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
