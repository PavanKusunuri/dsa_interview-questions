# Count Residue Prefixes

**Difficulty:** Easy · **Source:** [LeetCode 3803](https://leetcode.com/problems/count-residue-prefixes/)

## Problem

A prefix counts if its number of distinct letters equals its length mod 3.

## Example

```text
input:  "abc"
output: 2
```

## Approach

Grow a set of letters while scanning.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
