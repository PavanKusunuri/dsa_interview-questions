# Split a String into Balanced Strings

**Difficulty:** Easy · **Source:** [LeetCode 1221](https://leetcode.com/problems/split-a-string-in-balanced-strings/)

## Problem

Split an `L`/`R` string into the most pieces each having equal counts.

## Example

```text
input:  "RLRRLLRLRL"
output: 4
```

## Approach

Keep a running balance and cut every time it returns to zero.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
