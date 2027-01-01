# First Mirror Match

**Difficulty:** Easy · **Source:** [LeetCode 3884](https://leetcode.com/problems/first-matching-character-from-both-ends/)

## Problem

Return the smallest `i` with `s[i] == s[n-1-i]`, or -1.

## Example

```text
input:  "abcacbd"
output: 1
```

## Approach

Compare the string with its reverse.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
