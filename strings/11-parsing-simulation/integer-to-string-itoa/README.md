# Integer to String (itoa)

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Convert an integer to its string form in a base from 2 to 36, without built-in conversion.

## Example

```text
input:  -123, 10
output: "-123"
```

## Approach

Repeatedly take the remainder to get the lowest digit, then reverse. Handle zero and the sign separately.

## Complexity

- Time: O(log n)
- Space: O(log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
