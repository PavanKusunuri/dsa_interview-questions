# Write a Number in Hexspeak

**Difficulty:** Easy · **Source:** [LeetCode 1271](https://leetcode.com/problems/hexspeak/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Convert a decimal string to hexadecimal with `0` written as `O` and `1` as `I`. Other digits are not allowed.

## Example

```text
input:  "257"
output: "IOI"
```

## Approach

Convert, substitute, then check that only letters remain.

## Complexity

- Time: O(log n)
- Space: O(log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
