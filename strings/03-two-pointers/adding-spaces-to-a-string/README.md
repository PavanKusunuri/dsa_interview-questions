# Insert Spaces at Given Indices

**Difficulty:** Medium · **Source:** [LeetCode 2109](https://leetcode.com/problems/adding-spaces-to-a-string/)

## Problem

Insert a space before each listed index.

## Example

```text
input:  "LeetcodeHelpsMeLearn", [8, 13, 15]
output: "Leetcode Helps Me Learn"
```

## Approach

Cut the string at the indices and join the pieces with spaces.

## Complexity

- Time: O(n + k)
- Space: O(n + k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
