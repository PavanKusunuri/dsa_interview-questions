# Complex Number Multiplication

**Difficulty:** Medium · **Source:** [LeetCode 537](https://leetcode.com/problems/complex-number-multiplication/)

## Problem

Multiply two complex numbers given as `"a+bi"` strings.

## Example

```text
input:  "1+1i", "1+1i"
output: "0+2i"
```

## Approach

Parse the two integers and use `(a + bi)(c + di) = (ac - bd) + (ad + bc)i`.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
