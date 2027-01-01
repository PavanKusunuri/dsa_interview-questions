# Numbers with Non-Decreasing Digits in Base B

**Difficulty:** Hard · **Source:** [LeetCode 3519](https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/)

## Problem

Count integers in `[l, r]` whose base-`b` digits never decrease, modulo 1e9+7.

## Example

```text
input:  "23", "28", 8
output: 3
```

## Approach

Count up to `x` by walking its base-`b` digits: after fixing a smaller digit `d`, the rest is a **multiset** of digits from `d` upwards, a binomial coefficient.

## Complexity

- Time: O(len * b)
- Space: O(len)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
