# Word Pattern

**Difficulty:** Easy · **Source:** [LeetCode 290](https://leetcode.com/problems/word-pattern/)

## Problem

Does the sentence `s` follow `pattern`, with a one-to-one mapping between pattern letters and words?

## Example

```text
input:  "abba", "dog cat cat dog"
output: true
```

## Approach

Same idea as Isomorphic Strings, applied to letters and words. The number of distinct letters, distinct words and distinct (letter, word) pairs must be equal.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
