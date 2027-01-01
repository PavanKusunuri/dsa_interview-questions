# Reverse Prefix of Word

**Difficulty:** Easy · **Source:** [LeetCode 2000](https://leetcode.com/problems/reverse-prefix-of-word/)

## Problem

Reverse the prefix ending at the first occurrence of `ch`, if there is one.

## Example

```text
input:  "abcdefd", "d"
output: "dcbaefd"
```

## Approach

Find the index; if absent it is -1, and the reversed prefix is empty, which leaves the word unchanged.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
