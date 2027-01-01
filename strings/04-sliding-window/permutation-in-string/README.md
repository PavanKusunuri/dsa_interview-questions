# Permutation in String

**Difficulty:** Medium · **Source:** [LeetCode 567](https://leetcode.com/problems/permutation-in-string/)

## Problem

Does `s2` contain any permutation of `s1` as a substring?

## Example

```text
input:  "ab", "eidbaooo"
output: true
```

## Approach

Slide a window of length `len(s1)` over `s2`. Track how many characters are still **needed**; the window is a permutation when that reaches zero.

- `need[c]` may go negative, which means the window has a surplus of `c`.

## Complexity

- Time: O(n + m)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
