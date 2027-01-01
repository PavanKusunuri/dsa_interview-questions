# Strong Password Checker

**Difficulty:** Hard · **Source:** [LeetCode 420](https://leetcode.com/problems/strong-password-checker/)

## Problem

Find the minimum edits so a password has 6-20 characters, a lower, an upper and a digit, and no three equal characters in a row.

## Example

```text
input:  "a"
output: 5
```

## Approach

Let `missing` be the absent character types. Each run of length `L >= 3` needs `L // 3` replacements.
- **Short (< 6):** `max(missing, 6 - n)`.
- **OK length:** `max(missing, replacements)`.
- **Long:** you must delete `n - 20`. Spend deletions where they remove a replacement most cheaply: runs with `L % 3 == 0` (1 deletion), then `== 1` (2), then any run (3).

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
