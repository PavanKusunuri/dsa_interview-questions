# Detect Pattern of Length M Repeated K or More Times

**Difficulty:** Easy · **Source:** [LeetCode 1566](https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/)

## Problem

Is some block of length `m` repeated `k` times in a row?

## Example

```text
input:  [1, 2, 4, 4, 4, 4], 1, 3
output: true
```

## Approach

Count consecutive positions where **`arr[i] == arr[i + m]`**; `(k - 1) * m` in a row is enough.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
