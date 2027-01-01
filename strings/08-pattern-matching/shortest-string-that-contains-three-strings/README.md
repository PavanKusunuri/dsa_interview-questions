# Shortest String Containing Three Strings

**Difficulty:** Medium · **Source:** [LeetCode 2800](https://leetcode.com/problems/shortest-string-that-contains-three-strings/)

## Problem

Return the shortest (then lexicographically smallest) string containing `a`, `b` and `c`.

## Example

```text
input:  "abc", "bca", "aaa"
output: "aaabca"
```

## Approach

Try all six orders, merging each pair with the **largest overlap** (or nothing if one already contains the other).

## Complexity

- Time: O(n^2) for length n
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
