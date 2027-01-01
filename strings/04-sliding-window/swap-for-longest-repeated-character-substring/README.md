# Swap for Longest Repeated Character Substring

**Difficulty:** Medium · **Source:** [LeetCode 1156](https://leetcode.com/problems/swap-for-longest-repeated-character-substring/)

## Problem

Swap at most one pair of characters. What is the longest run of a single character you can get?

## Example

```text
input:  "ababa"
output: 3
```

## Approach

Group into runs. For each character:
- A run can grow by 1 if another copy of that character exists elsewhere.
- Two runs separated by exactly one other character can be joined (plus 1 more if a third copy exists).

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
