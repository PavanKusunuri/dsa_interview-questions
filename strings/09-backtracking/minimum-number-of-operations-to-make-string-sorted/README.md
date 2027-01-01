# Operations to Sort a String

**Difficulty:** Hard · **Source:** [LeetCode 1830](https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/)

## Problem

Each operation steps to the previous permutation. How many until the string is sorted? Answer modulo 1e9+7.

## Example

```text
input:  "cba"
output: 5
```

## Approach

That is the string's **rank** among permutations of its letters. At each position, count arrangements starting with a smaller letter: multinomial coefficients using modular inverses.

## Complexity

- Time: O(26 * n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
