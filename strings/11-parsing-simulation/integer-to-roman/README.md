# Integer to Roman

**Difficulty:** Medium · **Source:** [LeetCode 12](https://leetcode.com/problems/integer-to-roman/)

## Problem

Convert 1..3999 to a Roman numeral.

## Example

```text
input:  3749
output: "MMMDCCXLIX"
```

## Approach

**Greedy** over a table that already includes the six subtractive forms: use each value as many times as it fits.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
