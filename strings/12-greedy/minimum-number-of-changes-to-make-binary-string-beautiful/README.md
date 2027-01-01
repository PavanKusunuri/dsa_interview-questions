# Changes to Make Every Block Even

**Difficulty:** Medium · **Source:** [LeetCode 2914](https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/)

## Problem

Split an even-length binary string into even-length blocks of one bit each with the fewest changes.

## Example

```text
input:  "1001"
output: 2
```

## Approach

Look at disjoint pairs: each mismatched pair needs exactly one change.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
