# Smallest Number from a DI Pattern

**Difficulty:** Medium · **Source:** [LeetCode 2375](https://leetcode.com/problems/construct-smallest-number-from-di-string/)

## Problem

Use digits 1-9 without repeats to make the smallest number that follows the `I`/`D` pattern.

## Example

```text
input:  "IIIDIDDD"
output: "123549876"
```

## Approach

Push digits in order; at each `I` (and at the end) **pop the whole stack**, which reverses every `D` run.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
