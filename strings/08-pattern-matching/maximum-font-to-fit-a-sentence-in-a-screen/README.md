# Largest Font that Fits on One Line

**Difficulty:** Medium · **Source:** [LeetCode 1618](https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the largest font size at which the text fits the screen width and height, or -1. Character width and height never shrink as the size grows. Here they are given as lists aligned with `fonts`, with one width for every letter.

## Example

```text
input:  "helloworld", 80, 20, [6, 8, 10, 12], [6, 8, 10, 12], [6, 8, 10, 12]
output: 8
```

## Approach

Fitting is monotonic in the size, so **binary search** the sorted font list.

## Complexity

- Time: O(n log f)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
