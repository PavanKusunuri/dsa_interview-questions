# Apply a List of Rotations

**Difficulty:** Easy · **Source:** [LeetCode 1427](https://leetcode.com/problems/perform-string-shifts/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each shift rotates the string left (direction 0) or right (1) by some amount. Return the result.

## Example

```text
input:  "abc", [[0, 1], [1, 2]]
output: "cab"
```

## Approach

Add the shifts into **one net rotation** and apply it once.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
