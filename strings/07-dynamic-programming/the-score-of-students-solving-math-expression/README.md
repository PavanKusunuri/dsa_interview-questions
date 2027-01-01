# Scoring Students on a Math Expression

**Difficulty:** Hard · **Source:** [LeetCode 2019](https://leetcode.com/problems/the-score-of-students-solving-math-expression/)

## Problem

The expression has single digits, `+` and `*`. A correct answer scores 5; an answer obtainable by doing the operators in another order scores 2.

## Example

```text
input:  "7+3*1*2", [20, 13, 42]
output: 7
```

## Approach

**Interval DP**: the set of values each sub-expression can produce under any bracketing, dropping values above 1000. Compute the true value separately with normal precedence.

## Complexity

- Time: O(n^3 * V^2) in the worst case
- Space: O(n^2 * V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
