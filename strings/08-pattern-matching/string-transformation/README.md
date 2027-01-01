# Rotate One String into Another in K Steps

**Difficulty:** Hard · **Source:** [LeetCode 2851](https://leetcode.com/problems/string-transformation/)

## Problem

Each step moves a proper non-empty suffix to the front. Count the ways to turn `s` into `t` in exactly `k` steps.

## Example

```text
input:  "abcd", "cdab", 2
output: 2
```

## Approach

Every step is a non-zero rotation. The number of ways to reach rotation 0 has a **closed form** `((n-1)^k + (-1)^k (n-1)) / n`, and every other rotation `((n-1)^k - (-1)^k) / n`. Find the matching rotations with KMP.

## Complexity

- Time: O(n + log k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
