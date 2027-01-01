# Valid Palindrome II

**Difficulty:** Easy · **Source:** [LeetCode 680](https://leetcode.com/problems/valid-palindrome-ii/)

## Problem

Can `s` be a palindrome after deleting **at most one** character?

## Example

```text
input:  "aba"
output: true
```

## Approach

Walk inward until the first mismatch. The only options are to delete the left or the right character of that pair, so check whether either remaining range is a palindrome.

## Complexity

- Time: O(n)
- Space: O(1) extra in spirit (the slices here copy; index checks avoid that)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
