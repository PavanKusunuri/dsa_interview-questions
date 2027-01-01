# Palindrome Partitioning II

**Difficulty:** Hard · **Source:** [LeetCode 132](https://leetcode.com/problems/palindrome-partitioning-ii/)

## Problem

Find the minimum number of cuts so that every piece is a palindrome.

## Example

```text
input:  "aab"
output: 1
```

## Approach

`cuts[i]` = fewest cuts for the prefix of length `i`. Expand around every centre; each palindrome `s[l..r]` gives `cuts[r+1] = min(cuts[r+1], cuts[l] + 1)`. Starting with `cuts[0] = -1` removes the special case.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
