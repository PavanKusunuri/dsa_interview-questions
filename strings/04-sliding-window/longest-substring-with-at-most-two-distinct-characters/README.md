# Longest Substring with At Most Two Distinct Characters

**Difficulty:** Medium · **Source:** [LeetCode 159](https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the length of the longest substring with at most two distinct characters.

## Example

```text
input:  "eceba"
output: 3
```

## Approach

Store each window character's **last index**. When a third appears, evict the one whose last occurrence is oldest and start just after it.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
