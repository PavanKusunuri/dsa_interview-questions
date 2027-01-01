# Break a Palindrome

**Difficulty:** Medium · **Source:** [LeetCode 1328](https://leetcode.com/problems/break-a-palindrome/)

## Problem

Change exactly one character of a palindrome so it is no longer a palindrome and is lexicographically smallest.

## Example

```text
input:  "abccba"
output: "aaccba"
```

## Approach

In the first half, change the first non-`a` to `a`. If the first half is all `a`, change the **last** character to `b`. A single character cannot be fixed, so return `""`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
