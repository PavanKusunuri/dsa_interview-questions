# Subsequence with One Letter Replaced

**Difficulty:** Medium · **Source:** [LeetCode 3983](https://leetcode.com/problems/subsequence-after-one-replacement/)

## Problem

Can `s` become a subsequence of `t` after replacing at most one of its letters?

## Example

```text
input:  "cat", "chat"
output: true
```

## Approach

Match greedily from the left to learn where each prefix of `s` **ends** in `t`, and from the right to learn where each suffix **starts**. Position `i` can be the replaced one if at least one letter of `t` is free between the two.

## Complexity

- Time: O(n + m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
