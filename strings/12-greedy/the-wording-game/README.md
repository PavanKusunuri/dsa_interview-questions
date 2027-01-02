# Two-Player Word Ladder Game

**Difficulty:** Hard · **Source:** [LeetCode 2868](https://leetcode.com/problems/the-wording-game/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Players alternate. Each must play a word from their sorted list that is larger than the last word and starts with the same or the next letter. Alice opens with her smallest. Does she win?

## Example

```text
input:  ["avokado", "dabar"], ["brazil"]
output: false
```

## Approach

It is always best to answer with the **smallest** word that qualifies, so two pointers simulate the game.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
