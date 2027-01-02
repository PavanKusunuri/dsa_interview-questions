# Neighboring Bitwise XOR

**Difficulty:** Medium · **Source:** [LeetCode 2683](https://leetcode.com/problems/neighboring-bitwise-xor/)

## Problem

Can the array of adjacent XORs come from some binary array?

## Example

```text
input:  [1, 1, 0]
output: true
```

## Approach

Going round the circle cancels everything, so the **XOR must be zero**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
