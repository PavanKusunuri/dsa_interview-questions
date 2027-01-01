# Substrings Divisible by Their Last Digit

**Difficulty:** Hard · **Source:** [LeetCode 3448](https://leetcode.com/problems/count-substrings-divisible-by-last-digit/)

## Problem

Count substrings whose value is divisible by their last digit (which must not be 0).

## Example

```text
input:  "12936"
output: 11
```

## Approach

For each divisor 1-9, keep how many substrings ending here leave each **remainder**.

## Complexity

- Time: O(81 * n)
- Space: O(81)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
