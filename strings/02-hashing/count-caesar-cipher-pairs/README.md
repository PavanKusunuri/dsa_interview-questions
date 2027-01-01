# Count Caesar-Shift Pairs

**Difficulty:** Medium · **Source:** [LeetCode 3805](https://leetcode.com/problems/count-caesar-cipher-pairs/)

## Problem

Count pairs of equal-length words where one is a cyclic alphabet shift of the other.

## Example

```text
input:  ["fusion", "layout"]
output: 1
```

## Approach

**Normalise** each word by the differences from its first letter, then count equal keys.

## Complexity

- Time: O(n * L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
