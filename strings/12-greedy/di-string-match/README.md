# DI String Match

**Difficulty:** Easy · **Source:** [LeetCode 942](https://leetcode.com/problems/di-string-match/)

## Problem

Build a permutation of `0..n` that goes up where `s` has `I` and down where it has `D`.

## Example

```text
input:  "IDID"
output: [0, 4, 1, 3, 2]
```

## Approach

Keep the smallest and largest unused numbers. `I` takes the smallest, `D` the largest; whatever is left goes last.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
