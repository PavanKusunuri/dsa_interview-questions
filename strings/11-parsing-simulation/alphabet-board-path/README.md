# Alphabet Board Path

**Difficulty:** Medium · **Source:** [LeetCode 1138](https://leetcode.com/problems/alphabet-board-path/)

## Problem

Letters are laid out five per row with `z` alone on the last row. Output moves `UDLR` and `!` to type `target`.

## Example

```text
input:  "leet"
output: "DDR!UURRR!!DDD!"
```

## Approach

Each letter has coordinates. Move **up and left first**, then down and right, so you never step off the board next to `z`.

## Complexity

- Time: O(n)
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
