# Decode the Encoding Function

**Difficulty:** Medium · **Source:** [LeetCode 1256](https://leetcode.com/problems/encode-number/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A table maps 0, 1, 2, 3, 4, 5, 6, ... to "", "0", "1", "00", "01", "10", "11", ... Return the string for `num`.

## Example

```text
input:  23
output: "1000"
```

## Approach

It is the binary form of `num + 1` **without its leading 1**.

## Complexity

- Time: O(log n)
- Space: O(log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
