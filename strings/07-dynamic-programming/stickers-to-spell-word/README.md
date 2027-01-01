# Stickers to Spell Word

**Difficulty:** Hard · **Source:** [LeetCode 691](https://leetcode.com/problems/stickers-to-spell-word/)

## Problem

Each sticker can be used any number of times; cut out letters to spell `target`. Return the fewest stickers, or -1.

## Example

```text
input:  ["with", "example", "science"], "thehat"
output: 3
```

## Approach

State = the letters still needed (a sorted string). Try each sticker that contains the **first** needed letter (some sticker must supply it, so this prunes safely) and recurse on what remains.

## Complexity

- Time: O(2^T * S * T), T = len(target), S = number of stickers
- Space: O(2^T)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
