# Shortest Palindrome

**Difficulty:** Hard · **Source:** [LeetCode 214](https://leetcode.com/problems/shortest-palindrome/)

## Problem

Add the fewest characters **in front** of `s` to make it a palindrome.

## Example

```text
input:  "aacecaaa"
output: "aaacecaaa"
```

## Approach

We need the longest palindromic **prefix** of `s`. In `s + '#' + reverse(s)`, that is the longest proper prefix that is also a suffix, which the KMP failure function computes. Reverse the remaining tail and prepend it.

(The same method answers "minimum characters to add at the front".)

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
