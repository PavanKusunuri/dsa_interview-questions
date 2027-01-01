# Are Two Strings Almost Equivalent?

**Difficulty:** Easy · **Source:** [LeetCode 2068](https://leetcode.com/problems/check-whether-two-strings-are-almost-equivalent/)

## Problem

Each letter's count may differ by at most 3 between the words.

## Example

```text
input:  "aaaa", "bccb"
output: false
```

## Approach

Count up for one word and down for the other.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
