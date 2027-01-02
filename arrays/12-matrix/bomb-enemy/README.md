# Bomb Enemy

**Difficulty:** Medium · **Source:** [LeetCode 361](https://leetcode.com/problems/bomb-enemy/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Place one bomb on an empty cell; it destroys enemies `E` in its row and column up to walls `W`. Return the most enemies destroyed.

## Example

```text
input:  [["0", "E", "0", "0"], ["E", "0", "W", "E"], ["0", "E", "0", "0"]]
output: 3
```

## Approach

Count enemies **once per wall-delimited segment** and add the count to each of its cells.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
