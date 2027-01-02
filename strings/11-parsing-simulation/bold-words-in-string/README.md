# Bold All Matching Words

**Difficulty:** Medium · **Source:** [LeetCode 758](https://leetcode.com/problems/bold-words-in-string/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Wrap every part of `s` that matches any word in `<b>` tags, merging overlapping or touching matches.

## Example

```text
input:  ["ab", "bc"], "aabcd"
output: "a<b>abc</b>d"
```

## Approach

First mark every covered character, then write the tags at the **edges of each marked run**.

## Complexity

- Time: O(n * w * L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
