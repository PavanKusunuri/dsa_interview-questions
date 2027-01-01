# Regular Expression Matching

**Difficulty:** Hard · **Source:** [LeetCode 10](https://leetcode.com/problems/regular-expression-matching/)

## Problem

Match the whole string against a pattern where `.` is any character and `*` means zero or more of the **preceding** element.

## Example

```text
input:  "aa", "a"
output: false
```

## Approach

`match(i, j)` = does `s[i:]` match `p[j:]`?
- `first` = current characters are compatible.
- If `p[j+1] == '*'`: either skip `x*` (`match(i, j+2)`), or consume one character (`first and match(i+1, j)`).
- Otherwise: `first and match(i+1, j+1)`.

## Complexity

- Time: O(n * m)
- Space: O(n * m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
