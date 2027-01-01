# Cost to Flip a Boolean Expression

**Difficulty:** Hard · **Source:** [LeetCode 1896](https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/)

## Problem

`0`, `1`, `&`, `|` and brackets are evaluated left to right. Changing a digit or an operator costs 1. Flip the result cheaply.

## Example

```text
input:  "1&(0|1)"
output: 1
```

## Approach

For every sub-expression keep `(cost to be 0, cost to be 1)` and combine pairs, allowing the operator to be switched for 1. A stack handles brackets.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
