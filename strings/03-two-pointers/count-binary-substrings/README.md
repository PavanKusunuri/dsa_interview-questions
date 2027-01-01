# Count Binary Substrings

**Difficulty:** Easy · **Source:** [LeetCode 696](https://leetcode.com/problems/count-binary-substrings/)

## Problem

Count substrings with equally many 0s and 1s where all 0s are together and all 1s are together.

## Example

```text
input:  "00110011"
output: 6
```

## Approach

Every such substring straddles the boundary between two adjacent runs. Two runs of lengths `a` and `b` contribute `min(a, b)`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
