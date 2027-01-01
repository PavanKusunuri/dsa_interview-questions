# First Almost-Equal Substring

**Difficulty:** Hard · **Source:** [LeetCode 3303](https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/)

## Problem

Find the first substring of `s` that matches `pattern` after changing at most one character.

## Example

```text
input:  "abcdefg", "bcdffg"
output: 1
```

## Approach

**Z-function** forwards gives the matched prefix length at each start; on the reversed strings it gives the matched suffix length. They must cover all but one position.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
