# Count Subsequences with Maximum Beauty

**Difficulty:** Hard · **Source:** [LeetCode 2842](https://leetcode.com/problems/count-k-subsequences-of-a-string-with-maximum-beauty/)

## Problem

Choose `k` different letters, one occurrence each; beauty sums their total frequencies. Count the choices with maximum beauty.

## Example

```text
input:  "bcca", 2
output: 4
```

## Approach

Take the highest frequencies. Only the group tied at the cut-off has a choice: **choose** which of them, and each chosen letter can use any of its occurrences.

## Complexity

- Time: O(n + 26 log 26)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
