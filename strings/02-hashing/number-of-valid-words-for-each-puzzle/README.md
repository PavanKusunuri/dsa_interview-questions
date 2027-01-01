# Valid Words for Each Puzzle

**Difficulty:** Hard · **Source:** [LeetCode 1178](https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/)

## Problem

A word is valid for a 7-letter puzzle if it contains the puzzle's first letter and uses only puzzle letters.

## Example

```text
input:  ["aaaa", "asas", "able", "ability", "actt", "actor", "access"], ["aboveyz", "abrodyz", "abslute", "absoryz", "actresz", "gaswxyz"]
output: [1, 1, 3, 2, 4, 0]
```

## Approach

Turn words into **bitmasks** and count them. For each puzzle, enumerate all submasks of its other 6 letters (64 of them), always adding the first letter.

## Complexity

- Time: O(total word length + 64 * puzzles)
- Space: O(words)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
