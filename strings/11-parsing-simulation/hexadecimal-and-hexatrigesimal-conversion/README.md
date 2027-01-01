# Base-16 Square and Base-36 Cube

**Difficulty:** Easy · **Source:** [LeetCode 3602](https://leetcode.com/problems/hexadecimal-and-hexatrigesimal-conversion/)

## Problem

Write `n^2` in base 16 and `n^3` in base 36, upper case, and join them.

## Example

```text
input:  13
output: "A91P1"
```

## Approach

Convert by repeated division.

## Complexity

- Time: O(log n)
- Space: O(log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
