# Split into Triples and One Pair

**Difficulty:** Easy · **Source:** [LeetCode 1933](https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Can the string be cut into blocks of one repeated digit, all of length 3 except exactly one of length 2?

## Example

```text
input:  "000111000"
output: false
```

## Approach

Handle each run on its own: a remainder of 1 is impossible, and a remainder of 2 must happen **exactly once**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
