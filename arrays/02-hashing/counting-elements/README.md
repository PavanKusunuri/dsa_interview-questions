# Counting Elements

**Difficulty:** Easy · **Source:** [LeetCode 1426](https://leetcode.com/problems/counting-elements/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count the elements `x` for which `x + 1` is also in the array (duplicates count separately).

## Example

```text
input:  [1, 2, 3]
output: 2
```

## Approach

Put the values in a **set** and test each element.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
