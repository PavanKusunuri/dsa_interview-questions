# No Number Is a Prefix of Another

**Difficulty:** Easy · **Source:** [LeetCode 3491](https://leetcode.com/problems/phone-number-prefix/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return true if no phone number in the list is a prefix of another.

## Example

```text
input:  ["1", "2", "4", "3"]
output: true
```

## Approach

After sorting, a prefix sits **right before** a number that extends it.

## Complexity

- Time: O(n log n * L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
