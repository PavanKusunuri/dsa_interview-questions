# Word Break II

**Difficulty:** Hard · **Source:** [LeetCode 140](https://leetcode.com/problems/word-break-ii/)

## Problem

Return **every** sentence that segments `s` into dictionary words.

## Example

```text
input:  "catsanddog", ["cat", "cats", "and", "sand", "dog"]
output: ["cats and dog", "cat sand dog"]
```

## Approach

`solve(i)` returns all sentences for the suffix starting at `i`: for each word that matches there, combine it with every sentence of the remainder. Memoising each start avoids repeated work.

## Complexity

- Time: Exponential in the worst case (the output itself can be)
- Space: Proportional to the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
