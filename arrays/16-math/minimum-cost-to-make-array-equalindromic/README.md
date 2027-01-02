# Minimum Cost to Make Array Equalindromic

**Difficulty:** Medium · **Source:** [LeetCode 2967](https://leetcode.com/problems/minimum-cost-to-make-array-equalindromic/)

## Problem

Cheapest way to make every element the same palindrome.

## Example

```text
input:  [1, 2, 3, 4, 5]
output: 6
```

## Approach

The cost is smallest nearest the median: try the **closest palindrome on each side**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
