# Palindrome Pairs

**Difficulty:** Hard · **Source:** [LeetCode 336](https://leetcode.com/problems/palindrome-pairs/)

## Problem

Given unique words, find all index pairs `(i, j)` where `words[i] + words[j]` is a palindrome.

## Example

```text
input:  ["abcd", "dcba", "lls", "s", "sssll"]
output: [[0, 1], [1, 0], [3, 2], [2, 4]]
```

## Approach

Split each word at every position into `prefix + suffix`:
- If `prefix` is a palindrome, putting `reverse(suffix)` **in front** works.
- If `suffix` is a palindrome, putting `reverse(prefix)` **behind** works.

Look the reversed part up in a hash map. Skip the empty suffix in the second case to avoid duplicate pairs.

## Complexity

- Time: O(n * L^2)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
