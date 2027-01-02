# Two Words that Differ in One Place

**Difficulty:** Medium · **Source:** [LeetCode 1554](https://leetcode.com/problems/strings-differ-by-one-character/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

All words have the same length. Do any two differ at exactly one index?

## Example

```text
input:  ["abcd", "acbd", "aacd"]
output: true
```

## Approach

Remove one position at a time from every word and look for a **repeat** of `(position, remainder)`. The words are distinct.

## Complexity

- Time: O(n * m^2)
- Space: O(n * m^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
