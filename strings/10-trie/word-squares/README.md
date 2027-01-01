# Word Squares

**Difficulty:** Hard · **Source:** [LeetCode 425](https://leetcode.com/problems/word-squares/)

## Problem

Build all squares where the `k`-th row equals the `k`-th column. Words may be reused.

## Example

```text
input:  ["area", "lead", "wall", "lady", "ball"]
output: [["wall", "area", "lead", "lady"], ["ball", "area", "lead", "lady"]]
```

## Approach

Backtrack row by row. The next row's required prefix is the column of letters already placed, so index all words by prefix.

## Complexity

- Time: O(n * 26^L) worst case, far less with pruning
- Space: O(n * L^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
