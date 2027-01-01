# Smallest String after Removing Stars

**Difficulty:** Medium · **Source:** [LeetCode 3170](https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/)

## Problem

Each `*` deletes itself and one smallest letter to its left. Make the result as small as possible.

## Example

```text
input:  "aaba*"
output: "aab"
```

## Approach

Delete the **rightmost** smallest letter. Keep a stack of positions for each letter.

## Complexity

- Time: O(26 * n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
