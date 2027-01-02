# Missing Number In Arithmetic Progression

**Difficulty:** Easy · **Source:** [LeetCode 1228](https://leetcode.com/problems/missing-number-in-arithmetic-progression/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

One interior value was removed from an arithmetic progression. Return it.

## Example

```text
input:  [5, 7, 11, 13]
output: 9
```

## Approach

The full progression's sum is `(first + last) * (n + 1) / 2`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
