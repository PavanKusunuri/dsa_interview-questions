# Prefix-and-Suffix Pairs II

**Difficulty:** Hard · **Source:** [LeetCode 3045](https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/)

## Problem

The same count with up to 100,000 words.

## Example

```text
input:  ["a", "aba", "ababa", "aa"]
output: 4
```

## Approach

Insert each word into a **trie of character pairs** `(w[i], w[-1-i])`. A path ending at a stored word means that word is both prefix and suffix.

## Complexity

- Time: O(total length)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
