# Find the Maximum Sequence Value of Array

**Difficulty:** Hard · **Source:** [LeetCode 3287](https://leetcode.com/problems/find-the-maximum-sequence-value-of-array/)

## Problem

Largest XOR of the ORs of two consecutive groups of `k` chosen elements.

## Example

```text
input:  [2, 6, 7], 1
output: 5
```

## Approach

Collect the **achievable ORs of exactly `k` elements** for every prefix and suffix, then try every split.

## Complexity

- Time: O(nk * 128 + n * 128^2)
- Space: O(n * 128)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
