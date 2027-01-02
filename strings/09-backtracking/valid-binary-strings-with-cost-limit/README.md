# Binary Strings with No Adjacent Ones and a Cost Limit

**Difficulty:** Medium · **Source:** [LeetCode 3955](https://leetcode.com/problems/valid-binary-strings-with-cost-limit/)

## Problem

List all binary strings of length `n` with no `11`, where the indices of the ones add up to at most `k`.

## Example

```text
input:  3, 1
output: ["000", "010", "100"]
```

## Approach

**Backtrack** position by position. A `0` is always allowed; a `1` only after a `0` and within the remaining budget.

## Complexity

- Time: O(n * 2^n)
- Space: O(n) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
