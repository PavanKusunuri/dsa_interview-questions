# Best Poker Hand

**Difficulty:** Easy · **Source:** [LeetCode 2347](https://leetcode.com/problems/best-poker-hand/)

## Problem

The best poker hand among flush, three of a kind, pair and high card.

## Example

```text
input:  [13, 2, 3, 1, 9], ["a", "a", "a", "a", "a"]
output: "Flush"
```

## Approach

Check **one suit** first, then the most repeated rank.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
