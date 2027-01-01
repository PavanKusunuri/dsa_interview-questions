# Valid Palindrome

**Difficulty:** Easy · **Source:** [LeetCode 125](https://leetcode.com/problems/valid-palindrome/)

## Problem

Ignoring case and everything that is not a letter or digit, does `s` read the same both ways?

## Example

```text
input:  "A man, a plan, a canal: Panama"
output: true
```

## Approach

Two pointers from the ends. Skip non-alphanumeric characters, compare the lower-cased pair, and move inward. No cleaned copy is needed.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
