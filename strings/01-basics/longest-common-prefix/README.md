# Longest Common Prefix

**Difficulty:** Easy · **Source:** [LeetCode 14](https://leetcode.com/problems/longest-common-prefix/)

## Problem

Return the longest prefix shared by every string in the array, or `""` if there is none.

## Example

```text
input:  ["flower", "flow", "flight"]
output: "fl"
```

## Approach

**Vertical scan.** Take the first word as the candidate and compare one column at a time. Stop at the first column where some word ends or differs.

Alternative: sort the array and compare only the first and last words.

## Complexity

- Time: O(S), where S is the total number of characters
- Space: O(1) beyond the result

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
