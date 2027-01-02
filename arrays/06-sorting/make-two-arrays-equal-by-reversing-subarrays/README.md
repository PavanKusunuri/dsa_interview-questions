# Make Two Arrays Equal by Reversing Subarrays

**Difficulty:** Easy · **Source:** [LeetCode 1460](https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/)

## Problem

Can reversing subarrays turn `arr` into `target`?

## Example

```text
input:  [1, 2, 3, 4], [2, 4, 1, 3]
output: true
```

## Approach

Reversals can produce **any order**, so the two must hold the same values.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
