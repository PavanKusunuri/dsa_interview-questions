# Design Phone Directory

**Difficulty:** Medium · **Source:** [LeetCode 379](https://leetcode.com/problems/design-phone-directory/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design a directory of numbers `0..max_numbers-1`: `get()` hands out any free number (or `-1`), `check(number)` says if it is free, and `release(number)` returns it.

## Example

```text
operations: ["PhoneDirectory", "get", "check", "get", "release", "release", "check", "get", "get"]
arguments:  [[1], [], [0], [], [0], [0], [0], [], []]
results:    [null, 0, false, -1, null, null, true, 0, -1]
```

## Approach

A **stack of free numbers plus a set** for the check.

## Complexity

- Time: O(1) per call
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
