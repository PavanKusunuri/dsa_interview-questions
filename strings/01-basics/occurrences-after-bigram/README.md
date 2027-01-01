# Occurrences After Bigram

**Difficulty:** Easy · **Source:** [LeetCode 1078](https://leetcode.com/problems/occurrences-after-bigram/)

## Problem

Return every word that directly follows the words `first second`.

## Example

```text
input:  "alice is a good girl she is a good student", "a", "good"
output: ["girl", "student"]
```

## Approach

Check each window of three words.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
