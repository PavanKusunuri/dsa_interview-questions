# Verifying an Alien Dictionary

**Difficulty:** Easy · **Source:** [LeetCode 953](https://leetcode.com/problems/verifying-an-alien-dictionary/)

## Problem

Are the words sorted according to a custom alphabet order?

## Example

```text
input:  ["hello", "leetcode"], "hlabcdefgijkmnopqrstuvwxyz"
output: true
```

## Approach

Checking adjacent pairs is enough. Translate each word into a list of ranks; list comparison then behaves like dictionary order, including "shorter prefix comes first".

## Complexity

- Time: O(total characters)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
