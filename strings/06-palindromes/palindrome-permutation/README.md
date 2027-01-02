# Palindrome Permutation

**Difficulty:** Easy · **Source:** [LeetCode 266](https://leetcode.com/problems/palindrome-permutation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Can the letters of `s` be rearranged into a palindrome?

## Example

```text
input:  "code"
output: false
```

## Approach

At most **one** character may have an odd count. A set that toggles membership tracks exactly the odd ones.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
