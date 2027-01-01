# Binary Strings Without Consecutive 1s

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Return all binary strings of length `n` that never contain `11`, in sorted order.

## Example

```text
input:  3
output: ["000", "001", "010", "100", "101"]
```

## Approach

Append `0` always, and `1` only if the previous character is not `1`. The count is a Fibonacci number.

## Complexity

- Time: O(n * F(n))
- Space: O(n) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
