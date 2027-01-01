# Palindrome Partitioning

**Difficulty:** Medium · **Source:** [LeetCode 131](https://leetcode.com/problems/palindrome-partitioning/)

## Problem

Return every way to cut `s` into palindromic pieces.

## Example

```text
input:  "aab"
output: [["a", "a", "b"], ["aa", "b"]]
```

## Approach

**Backtracking:** at each start, try every palindromic prefix, recurse on the rest, then undo.

## Complexity

- Time: O(n * 2^n)
- Space: O(n) recursion, excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
