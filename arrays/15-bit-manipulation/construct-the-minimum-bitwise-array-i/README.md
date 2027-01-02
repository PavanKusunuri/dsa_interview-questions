# Construct the Minimum Bitwise Array I

**Difficulty:** Easy · **Source:** [LeetCode 3314](https://leetcode.com/problems/construct-the-minimum-bitwise-array-i/)

## Problem

Smallest `a` with `a | (a + 1)` equal to each given prime (small values).

## Example

```text
input:  [2, 3, 5, 7]
output: [-1, 1, 4, 3]
```

## Approach

Only 2 is impossible; otherwise clear the **highest bit of the trailing run of ones**.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
