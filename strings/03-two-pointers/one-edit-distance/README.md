# One Edit Distance

**Difficulty:** Medium · **Source:** [LeetCode 161](https://leetcode.com/problems/one-edit-distance/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Are the strings **exactly** one insert, delete or replace apart?

## Example

```text
input:  "ab", "acb"
output: true
```

## Approach

Make `s` the shorter one and find the first mismatch. Then the remainders must match after skipping one character (from `t` only for an insert, from both for a replace). No mismatch means `t` must be one longer.

## Complexity

- Time: O(n)
- Space: O(n) for the slices

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
