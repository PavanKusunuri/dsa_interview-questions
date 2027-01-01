# Split into Descending Consecutive Values

**Difficulty:** Medium · **Source:** [LeetCode 1849](https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/)

## Problem

Can `s` be split into at least two numbers, each exactly one less than the previous?

## Example

```text
input:  "1234"
output: false
```

## Approach

Choose the first number, then backtrack: the next piece must equal `previous - 1` (leading zeros are allowed).

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
