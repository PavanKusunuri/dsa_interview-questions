# Find the Integer Added to Array II

**Difficulty:** Medium · **Source:** [LeetCode 3132](https://leetcode.com/problems/find-the-integer-added-to-array-ii/)

## Problem

Shift that maps the array onto another after removing two elements.

## Example

```text
input:  [4, 20, 16, 12, 8], [14, 18, 10]
output: -2
```

## Approach

After sorting, the first kept element is among the **first three**; try each and check with two pointers.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
