# Coin Path

**Difficulty:** Hard · **Source:** [LeetCode 656](https://leetcode.com/problems/coin-path/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Starting at index 1 (1-indexed), jump at most `max_jump` steps at a time to the last index, paying the coins of each index visited (`-1` is blocked). Return the cheapest path, lexicographically smallest on ties, or `[]`.

## Example

```text
input:  [1, 2, 4, -1, 2], 2
output: [1, 3, 5]
```

## Approach

DP **from the end backwards**, choosing the smallest next index among equal costs.

## Complexity

- Time: O(n * max_jump)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
