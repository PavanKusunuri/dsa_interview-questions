# Zuma Game

**Difficulty:** Hard · **Source:** [LeetCode 488](https://leetcode.com/problems/zuma-game/)

## Problem

Insert balls from your hand into a row; three or more touching balls of one colour vanish, with chain reactions. Return the fewest balls needed to clear the row, or -1.

## Example

```text
input:  "WRRBBW", "RB"
output: -1
```

## Approach

Memoised search over `(board, hand)`. Only two kinds of insertion can help: next to a ball of the **same** colour (at the start of its run), or **between two equal balls** of another colour.

## Complexity

- Time: exponential, small limits (board up to 16, hand up to 5)
- Space: O(number of states)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
