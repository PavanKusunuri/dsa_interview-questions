# Finger Travel on a QWERTY Keyboard

**Difficulty:** Medium · **Source:** [LeetCode 3846](https://leetcode.com/problems/total-distance-to-type-a-string-using-one-finger/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

The finger starts on `a`. Add up the grid distance between successive keys of a three-row QWERTY keyboard.

## Example

```text
input:  "hello"
output: 17
```

## Approach

Precompute each key's `(row, column)` and sum Manhattan distances.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
