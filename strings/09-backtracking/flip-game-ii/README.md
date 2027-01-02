# Flip Game II

**Difficulty:** Medium · **Source:** [LeetCode 294](https://leetcode.com/problems/flip-game-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

With two players taking turns, can the first player force a win?

## Example

```text
input:  "++++"
output: true
```

## Approach

You win if **some** move leaves the opponent in a losing state. Memoise states.

## Complexity

- Time: exponential, much reduced by memoisation
- Space: O(number of states)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
