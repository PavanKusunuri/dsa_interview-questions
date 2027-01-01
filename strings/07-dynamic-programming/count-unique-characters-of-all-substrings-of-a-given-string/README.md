# Count Unique Characters of All Substrings

**Difficulty:** Hard · **Source:** [LeetCode 828](https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/)

## Problem

Sum, over every substring, the number of characters that occur exactly once in it.

## Example

```text
input:  "ABC"
output: 10
```

## Approach

Count **contributions** instead of substrings. An occurrence at `i` is unique in substrings that start after the previous same letter and end before the next one: `(i - prev) * (next - i)`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
