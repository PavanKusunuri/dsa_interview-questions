# Stamping the Sequence

**Difficulty:** Hard · **Source:** [LeetCode 936](https://leetcode.com/problems/stamping-the-sequence/)

## Problem

Starting from all `?`, each move stamps `stamp` somewhere, overwriting. Return positions that produce `target`.

## Example

```text
input:  "abc", "ababc"
output: true
```

## Approach

Work **backwards**: repeatedly erase any window that matches the stamp, treating `?` as a wildcard. Reverse the erase order. `stamping_works` replays the moves, since many answers are valid.

## Complexity

- Time: O((n - m) * n * m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
