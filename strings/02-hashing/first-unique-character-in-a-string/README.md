# First Unique Character in a String

**Difficulty:** Easy · **Source:** [LeetCode 387](https://leetcode.com/problems/first-unique-character-in-a-string/)

## Problem

Return the index of the first character that appears exactly once, or -1.

## Example

```text
input:  "leetcode"
output: 0
```

## Approach

First pass counts the characters. Second pass returns the first index whose count is one.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
