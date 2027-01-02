# Join Phrases on a Shared Word

**Difficulty:** Medium · **Source:** [LeetCode 1181](https://leetcode.com/problems/before-and-after-puzzle/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Merge two different phrases when the last word of one is the first word of the other. Return the distinct results sorted.

## Example

```text
input:  ["writing code", "code rocks"]
output: ["writing code rocks"]
```

## Approach

Index phrases by first word, then look up each phrase's last word.

## Complexity

- Time: O(n^2 * L)
- Space: O(n^2 * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
