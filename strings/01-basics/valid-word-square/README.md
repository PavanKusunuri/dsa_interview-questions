# Valid Word Square

**Difficulty:** Easy · **Source:** [LeetCode 422](https://leetcode.com/problems/valid-word-square/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Is the `k`-th row equal to the `k`-th column for every `k`? Rows may have different lengths.

## Example

```text
input:  ["abcd", "bnrt", "crmy", "dtye"]
output: true
```

## Approach

For every character at `(r, c)`, the mirrored position `(c, r)` must exist and match.

## Complexity

- Time: O(total characters)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
