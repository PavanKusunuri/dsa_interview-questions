# Sum of Digits After Converting Letters

**Difficulty:** Easy · **Source:** [LeetCode 1945](https://leetcode.com/problems/sum-of-digits-of-string-after-convert/)

## Problem

Turn letters into their alphabet positions, then sum the digits `k` times.

## Example

```text
input:  "iiii", 1
output: 36
```

## Approach

Do the conversion as a string, then repeat the digit sum.

## Complexity

- Time: O(n * k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
