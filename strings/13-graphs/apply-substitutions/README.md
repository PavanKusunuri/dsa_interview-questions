# Expand Nested Placeholders

**Difficulty:** Medium · **Source:** [LeetCode 3481](https://leetcode.com/problems/apply-substitutions/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Replace every `%K%` in `text` with its value; values may contain placeholders too, without cycles.

## Example

```text
input:  [["A", "abc"], ["B", "def"]], "%A%_%B%"
output: "abc_def"
```

## Approach

Expand a key **recursively** and memoise the result.

## Complexity

- Time: O(total expanded length)
- Space: O(total expanded length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
