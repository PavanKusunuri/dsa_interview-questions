# Word Break

**Difficulty:** Medium · **Source:** [LeetCode 139](https://leetcode.com/problems/word-break/)

## Problem

Can `s` be split into a sequence of dictionary words (reuse allowed)?

## Example

```text
input:  "leetcode", ["leet", "code"]
output: true
```

## Approach

`ok[i]` = the first `i` characters can be segmented. `ok[i]` is true if some `ok[j]` is true and `s[j:i]` is a word. Only look back as far as the longest word.

## Complexity

- Time: O(n * L^2), where L is the longest word
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
