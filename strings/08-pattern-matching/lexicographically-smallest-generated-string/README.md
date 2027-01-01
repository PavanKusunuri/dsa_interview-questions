# Smallest String Satisfying Match Flags

**Difficulty:** Hard · **Source:** [LeetCode 3474](https://leetcode.com/problems/lexicographically-smallest-generated-string/)

## Problem

`str1[i] = T` means `str2` must start at `i`; `F` means it must not. Build the smallest string of length `n + m - 1`.

## Example

```text
input:  "TFTF", "ab"
output: "ababa"
```

## Approach

Write the forced copies and check for conflicts, fill the rest with `a`, then break each unwanted match by turning its **last free position** into `b`.

## Complexity

- Time: O(n * m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
