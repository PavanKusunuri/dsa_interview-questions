# Longest Palindrome from Two-Letter Words

**Difficulty:** Medium · **Source:** [LeetCode 2131](https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/)

## Problem

Concatenate some two-letter words (each at most once) into the longest palindrome.

## Example

```text
input:  ["lc", "cl", "gg"]
output: 6
```

## Approach

- A word pairs with its reverse, adding 4.
- Words like `aa` pair with themselves; one unpaired one may sit in the middle, adding 2.

Process words one at a time, matching each against the unmatched reverses seen so far.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
