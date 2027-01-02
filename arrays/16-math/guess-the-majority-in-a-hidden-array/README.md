# Guess the Majority in a Hidden Array

**Difficulty:** Medium · **Source:** [LeetCode 1538](https://leetcode.com/problems/guess-the-majority-in-a-hidden-array/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A hidden 0/1 array: `query(a, b, c, d)` says whether four elements are all equal (4), split 3-1 (2) or 2-2 (0). Return any index of the majority value, or `-1` on a tie.

## Example

```text
input:  [0, 0, 1, 0, 1, 1, 1, 1]
output: 2   (other answers may also be valid)
```

## Approach

Learn whether **each element equals element 3** by swapping it into a fixed query; a swap of unequal values always changes the answer.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
