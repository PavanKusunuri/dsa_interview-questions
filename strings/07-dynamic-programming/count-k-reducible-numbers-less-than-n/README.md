# Count K-Reducible Numbers

**Difficulty:** Hard · **Source:** [LeetCode 3352](https://leetcode.com/problems/count-k-reducible-numbers-less-than-n/)

## Problem

Replacing a number by its count of set bits is one step. Count positive numbers below the binary `s` that reach 1 within `k` steps.

## Example

```text
input:  "111", 1
output: 3
```

## Approach

After the first step only the **popcount** matters, and it is small. Count numbers below `s` for each popcount with binomials along the bits of `s`.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
