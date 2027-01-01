# Split Two Strings to Make a Palindrome

**Difficulty:** Medium · **Source:** [LeetCode 1616](https://leetcode.com/problems/split-two-strings-to-make-palindrome/)

## Problem

Cut both strings at the same index. Can a prefix of one plus the suffix of the other be a palindrome?

## Example

```text
input:  "x", "y"
output: true
```

## Approach

Match the prefix of `a` with the suffix of `b` from the outside in. When they stop matching, the **middle** must be a palindrome in either `a` or `b`. Also try with the roles swapped.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
