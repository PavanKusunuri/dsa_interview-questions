# Count Different Integers in a String

**Difficulty:** Easy · **Source:** [LeetCode 1805](https://leetcode.com/problems/number-of-different-integers-in-a-string/)

## Problem

Replace letters with spaces and count the distinct integers left, ignoring leading zeros.

## Example

```text
input:  "a123bc34d8ef34"
output: 3
```

## Approach

Extract digit runs and strip leading zeros. Compare as **text**, since the numbers can be huge.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
