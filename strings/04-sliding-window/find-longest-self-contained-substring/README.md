# Longest Substring Sharing No Letter with the Rest

**Difficulty:** Hard · **Source:** [LeetCode 3104](https://leetcode.com/problems/find-longest-self-contained-substring/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the longest substring, other than `s` itself, whose letters appear nowhere else. Return -1 if none.

## Example

```text
input:  "abba"
output: 2
```

## Approach

Such a substring starts at some letter's **first** occurrence. From each of the 26 starts, extend while no letter began earlier, and accept where all letters have ended.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
