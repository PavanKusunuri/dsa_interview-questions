# Equal After Swaps at Even Distance II

**Difficulty:** Medium · **Source:** [LeetCode 2840](https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/)

## Problem

You may swap characters at positions an even distance apart. Can the strings be made equal?

## Example

```text
input:  "abcdba", "cabdab"
output: true
```

## Approach

Count letters separately for each parity and compare.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
