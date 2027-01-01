# Subtract Large Numbers Given as Strings

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Return `a - b` for two non-negative integers given as strings, without big-integer types.

## Example

```text
input:  "100", "1"
output: "99"
```

## Approach

Make sure the larger number is on top (compare length, then text), subtract digit by digit with a **borrow**, then strip leading zeros and add the sign.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
