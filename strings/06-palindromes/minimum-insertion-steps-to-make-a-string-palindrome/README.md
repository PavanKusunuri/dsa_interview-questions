# Minimum Insertions to Make a Palindrome

**Difficulty:** Hard · **Source:** [LeetCode 1312](https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/)

## Problem

Find the fewest characters to insert **anywhere** to make `s` a palindrome.

## Example

```text
input:  "zzazz"
output: 0
```

## Approach

Keep the longest palindromic subsequence and mirror everything else: `n - LPS`. The LPS equals the LCS of `s` and its reverse.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
