# Fraction to Recurring Decimal

**Difficulty:** Medium · **Source:** [LeetCode 166](https://leetcode.com/problems/fraction-to-recurring-decimal/)

## Problem

Write a fraction as a decimal, putting the repeating part in parentheses.

## Example

```text
input:  1, 2
output: "0.5"
```

## Approach

Long division. A repeating **remainder** means the digits repeat from where it was first seen. Handle the sign and integer part first.

## Complexity

- Time: O(denominator)
- Space: O(denominator)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
