# Transformable by Sorting Substrings

**Difficulty:** Hard · **Source:** [LeetCode 1585](https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/)

## Problem

You may sort any substring of digits ascending. Can `s` become `t`?

## Example

```text
input:  "84532", "34852"
output: true
```

## Approach

Sorting only moves a smaller digit left past larger ones. So each digit of `t` must be taken from `s` with **no smaller digit still in front of it**.

## Complexity

- Time: O(10 * n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
