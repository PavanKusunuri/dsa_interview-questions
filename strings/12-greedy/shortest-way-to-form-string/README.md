# Shortest Way to Form a String

**Difficulty:** Medium · **Source:** [LeetCode 1055](https://leetcode.com/problems/shortest-way-to-form-string/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Fewest subsequences of `source` whose concatenation is `target`, or -1.

## Example

```text
input:  "abc", "abcbc"
output: 2
```

## Approach

Greedy: each pass over `source` consumes as much of `target` as possible. A pass that consumes nothing means a missing character.

## Complexity

- Time: O(n * m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
