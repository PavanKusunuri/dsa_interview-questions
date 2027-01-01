# Place Brackets to Minimise the Result

**Difficulty:** Medium · **Source:** [LeetCode 2232](https://leetcode.com/problems/minimize-result-by-adding-parentheses-to-expression/)

## Problem

Add one pair of brackets around the `+` in `a+b`; numbers outside multiply. Minimise the value.

## Example

```text
input:  "247+38"
output: "2(47+38)"
```

## Approach

Try every position for each bracket.

## Complexity

- Time: O(n^3) with string slicing
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
